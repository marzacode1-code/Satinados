import { wompiConfig, generateReference, integritySignature } from "@/lib/wompi";
import { buildOrderLines, createOrder, validateCoupon } from "@/lib/queries";

type Customer = {
  nombre: string;
  cedula: string;
  telefono: string;
  email: string;
  direccion: string;
  ciudad: string;
  departamento: string;
  transportadora?: string;
};

/**
 * POST /api/wompi/sign
 * Body: { items: [{ slug, quantity }], customer?: {...} }
 * Recalcula el total en el servidor, genera referencia + firma de integridad.
 * Si Wompi está configurado, crea el pedido en estado PENDING.
 * Si no, responde { configured: false } para el fallback a WhatsApp.
 */
export async function POST(req: Request) {
  let body: {
    items?: { slug: string; quantity: number }[];
    customer?: Customer;
    coupon?: string;
  };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "JSON inválido" }, { status: 400 });
  }

  const items = body.items ?? [];
  const { lines, totalCents } = await buildOrderLines(items);
  if (totalCents <= 0) {
    return Response.json({ error: "Carrito vacío" }, { status: 400 });
  }

  // Cupón (se vuelve a validar en el servidor, nunca se confía en el cliente).
  const subtotalPesos = Math.round(totalCents / 100);
  let discount = 0;
  let couponCode: string | null = null;
  if (body.coupon && body.coupon.trim()) {
    const check = await validateCoupon(body.coupon, subtotalPesos);
    if (check.valid) {
      discount = check.discount;
      couponCode = check.code;
    }
  }
  const totalPesos = Math.max(0, subtotalPesos - discount);
  const finalCents = totalPesos * 100;

  const cfg = wompiConfig();
  if (!cfg.configured) {
    return Response.json({
      configured: false,
      amountInCents: finalCents,
      subtotal: subtotalPesos,
      discount,
      coupon: couponCode,
    });
  }

  const currency = "COP";
  const reference = generateReference();
  const signature = integritySignature(
    reference,
    finalCents,
    currency,
    cfg.integritySecret,
  );

  // Crea el pedido PENDING (el webhook lo marcará como pagado).
  const c = body.customer;
  if (c) {
    try {
      await createOrder({
        reference,
        customerName: c.nombre,
        customerCedula: c.cedula,
        customerPhone: c.telefono,
        customerEmail: c.email,
        address: c.direccion,
        city: c.ciudad,
        department: c.departamento,
        carrier: c.transportadora ?? null,
        subtotal: subtotalPesos,
        total: totalPesos,
        couponCode,
        discount,
        items: lines,
      });
    } catch (e) {
      console.error("No se pudo crear el pedido:", e);
    }
  }

  return Response.json({
    configured: true,
    checkoutUrl: cfg.checkoutUrl,
    publicKey: cfg.publicKey,
    reference,
    signature,
    amountInCents: finalCents,
    currency,
    subtotal: subtotalPesos,
    discount,
    coupon: couponCode,
  });
}
