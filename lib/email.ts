import "server-only";
import { Resend } from "resend";
import { SITE, trackUrl } from "./site";
import type { OrderWithItems } from "./queries";

/**
 * Emails transaccionales con Resend.
 *
 * Funciona SIN configurar: si no hay RESEND_API_KEY, no envía nada (solo registra
 * en consola). Cuando el cliente cree su cuenta de Resend y agregue la llave,
 * los correos empiezan a salir solos — igual que con Wompi.
 *
 * Variables de entorno:
 * - RESEND_API_KEY   → llave de Resend (pendiente)
 * - EMAIL_FROM       → remitente verificado, ej "Satinados Kush House <ventas@tudominio.com>"
 * - ADMIN_EMAIL      → correo de la administración (ya configurado)
 */

function resendClient() {
  const key = process.env.RESEND_API_KEY;
  return key ? new Resend(key) : null;
}

const FROM =
  process.env.EMAIL_FROM || "Satinados Kush House <onboarding@resend.dev>";
const ADMIN_TO = process.env.ADMIN_EMAIL || SITE.pqrsEmail;

const cop = (n: number) =>
  "$" + Math.round(n).toLocaleString("es-CO", { maximumFractionDigits: 0 });

function itemsTable({ order, items }: OrderWithItems) {
  const rows = items
    .map(
      (i) =>
        `<tr>
          <td style="padding:6px 0;color:#1A1A1A">${i.productName} × ${i.quantity}</td>
          <td style="padding:6px 0;text-align:right;color:#1A1A1A">${cop(i.unitPrice * i.quantity)}</td>
        </tr>`,
    )
    .join("");
  return `
    <table style="width:100%;border-collapse:collapse;font-size:14px">
      ${rows}
      <tr><td colspan="2" style="border-top:1px solid #ECE7DA;padding-top:8px"></td></tr>
      <tr>
        <td style="font-weight:700;color:#0E0E0E">Total</td>
        <td style="font-weight:700;text-align:right;color:#0E0E0E">${cop(order.total)}</td>
      </tr>
    </table>`;
}

function shell(title: string, inner: string) {
  return `<!DOCTYPE html><html><body style="margin:0;background:#FBF8F0;font-family:Arial,Helvetica,sans-serif">
    <div style="max-width:560px;margin:0 auto;padding:32px 24px">
      <h1 style="font-size:22px;color:#0E0E0E;margin:0 0 4px">Satinados <span style="color:#E07B0E">Kush House</span></h1>
      <p style="color:#8A6D1F;margin:0 0 24px;font-size:13px">Tu smoke shop · envíos a toda Colombia</p>
      <div style="background:#fff;border:1px solid #ECE7DA;border-radius:16px;padding:24px">
        <h2 style="font-size:18px;color:#0E0E0E;margin:0 0 12px">${title}</h2>
        ${inner}
      </div>
      <p style="color:#8A6D1F;font-size:12px;text-align:center;margin-top:20px">
        ${SITE.location} · ${SITE.pqrsEmail}
      </p>
    </div>
  </body></html>`;
}

/**
 * Envía el correo de compra exitosa al cliente y el aviso de venta a la admin.
 * No lanza error: si algo falla, solo lo registra (no debe romper el webhook).
 */
export async function sendOrderEmails(data: OrderWithItems) {
  const r = resendClient();
  const { order } = data;

  if (!r) {
    console.log(
      `[email] RESEND_API_KEY ausente — se omite el envío del pedido ${order.reference}`,
    );
    return { sent: false, reason: "no-key" as const };
  }

  const table = itemsTable(data);

  const track = trackUrl(order.reference);
  const customerHtml = shell(
    "¡Gracias por tu compra! 🐝",
    `<p style="color:#1A1A1A;font-size:14px">Hola ${order.customerName}, recibimos tu pedido <strong>${order.reference}</strong> y ya está en preparación.</p>
     <div style="margin:16px 0">${table}</div>
     <p style="color:#1A1A1A;font-size:14px">Enviamos a: ${order.address}, ${order.city}, ${order.department}.${order.carrier ? ` Transportadora: <strong>${order.carrier}</strong>.` : ""}</p>
     <p style="text-align:center;margin:20px 0">
       <a href="${track}" style="display:inline-block;background:#0E0E0E;color:#FDB813;text-decoration:none;padding:12px 22px;border-radius:999px;font-size:14px;font-weight:700">Seguir mi pedido</a>
     </p>
     <p style="color:#8A6D1F;font-size:13px">Te avisaremos por correo cuando tu pedido salga.</p>`,
  );

  const adminHtml = shell(
    "Nueva venta 🎉",
    `<p style="color:#1A1A1A;font-size:14px">Pedido <strong>${order.reference}</strong> — estado: ${order.status}.</p>
     <p style="color:#1A1A1A;font-size:14px"><strong>${order.customerName}</strong><br>
     Cédula: ${order.customerCedula}<br>
     Tel: ${order.customerPhone} · ${order.customerEmail}<br>
     ${order.address}, ${order.city}, ${order.department}<br>
     <strong>Transportadora:</strong> ${order.carrier ?? "—"}</p>
     <div style="margin:16px 0">${table}</div>`,
  );

  try {
    await Promise.all([
      r.emails.send({
        from: FROM,
        to: order.customerEmail,
        subject: `Tu pedido Satinados Kush House ${order.reference}`,
        html: customerHtml,
      }),
      r.emails.send({
        from: FROM,
        to: ADMIN_TO,
        subject: `Nueva venta — ${order.reference} (${order.customerName})`,
        html: adminHtml,
      }),
    ]);
    return { sent: true as const };
  } catch (e) {
    console.error("[email] error al enviar:", e);
    return { sent: false, reason: "error" as const };
  }
}

/**
 * Avisa al cliente que su pedido fue despachado. Se llama cuando la
 * administración marca el pedido como "Enviado" en el panel.
 * Igual que el resto: si no hay RESEND_API_KEY, no envía nada (solo registra).
 */
export async function sendShippedEmail(data: OrderWithItems) {
  const r = resendClient();
  const { order } = data;

  if (!r) {
    console.log(
      `[email] RESEND_API_KEY ausente — se omite el aviso de envío del pedido ${order.reference}`,
    );
    return { sent: false, reason: "no-key" as const };
  }

  const track = trackUrl(order.reference);
  const html = shell(
    "¡Tu pedido va en camino! 📦",
    `<p style="color:#1A1A1A;font-size:14px">Hola ${order.customerName}, tu pedido <strong>${order.reference}</strong> ya salió hacia:</p>
     <p style="color:#1A1A1A;font-size:14px">${order.address}, ${order.city}, ${order.department}.</p>
     <div style="margin:16px 0">${itemsTable(data)}</div>
     <p style="text-align:center;margin:20px 0">
       <a href="${track}" style="display:inline-block;background:#0E0E0E;color:#FDB813;text-decoration:none;padding:12px 22px;border-radius:999px;font-size:14px;font-weight:700">Ver estado de mi pedido</a>
     </p>
     <p style="color:#8A6D1F;font-size:13px">Cualquier duda, escríbenos por WhatsApp. ¡Gracias por comprar en Satinados Kush House!</p>`,
  );

  try {
    await r.emails.send({
      from: FROM,
      to: order.customerEmail,
      subject: `Tu pedido Satinados Kush House ${order.reference} va en camino 📦`,
      html,
    });
    return { sent: true as const };
  } catch (e) {
    console.error("[email] error al enviar aviso de envío:", e);
    return { sent: false, reason: "error" as const };
  }
}
