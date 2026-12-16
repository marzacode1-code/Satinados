import { wompiConfig, verifyEventChecksum } from "@/lib/wompi";
import {
  updateOrderByReference,
  getOrderByReference,
  decrementStock,
} from "@/lib/queries";
import { sendOrderEmails } from "@/lib/email";

type OrderStatus = "PENDING" | "APPROVED" | "DECLINED" | "VOIDED" | "ERROR";

/**
 * POST /api/wompi/webhook
 * Wompi notifica aquí el resultado de cada transacción. Es la FUENTE DE VERDAD.
 * Valida el checksum del evento antes de dar nada por pagado. Al confirmar
 * APPROVED → registra el pago, envía correos y descuenta inventario.
 */
export async function POST(req: Request) {
  const cfg = wompiConfig();

  let event: unknown;
  try {
    event = await req.json();
  } catch {
    return new Response("JSON inválido", { status: 400 });
  }

  if (!verifyEventChecksum(event, cfg.eventsSecret)) {
    return new Response("Firma inválida", { status: 401 });
  }

  const e = event as {
    event?: string;
    data?: {
      transaction?: {
        id?: string;
        status?: string;
        reference?: string;
        payment_method_type?: string;
      };
    };
  };
  const tx = e.data?.transaction;

  console.log(
    `[Wompi] evento=${e.event} tx=${tx?.id} ref=${tx?.reference} estado=${tx?.status}`,
  );

  // Actualiza el pedido según el estado reportado por Wompi (fuente de verdad).
  if (tx?.reference && tx.status) {
    const status = tx.status as OrderStatus;

    // Estado anterior: para no repetir correos ni descontar stock dos veces
    // si Wompi reintenta el webhook del mismo pago.
    let wasApproved = false;
    try {
      const existing = await getOrderByReference(tx.reference);
      wasApproved = existing?.order.status === "APPROVED";
    } catch {
      /* si no se puede leer, seguimos igual */
    }

    try {
      await updateOrderByReference(
        tx.reference,
        status,
        tx.id,
        tx.payment_method_type,
      );
    } catch (err) {
      console.error("No se pudo actualizar el pedido:", err);
    }

    // Primera vez que el pago queda APROBADO → correos + descuento de stock.
    if (status === "APPROVED" && !wasApproved) {
      try {
        const data = await getOrderByReference(tx.reference);
        if (data) {
          await sendOrderEmails(data); // no hace nada si falta RESEND_API_KEY
          await decrementStock(data.items);
        }
      } catch (err) {
        console.error("No se pudo completar el post-pago:", err);
      }
    }
  }

  return Response.json({ ok: true });
}
