import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { isAdmin } from "@/lib/auth";
import { getOrderWithItems } from "@/lib/queries";
import { SITE } from "@/lib/site";

/**
 * GET /api/admin/pedidos/[id]/rotulo
 * Genera el "rótulo base" de envío en PDF (A6): destinatario, remitente,
 * referencia y productos. SIN número de guía (lo agrega la transportadora).
 * Protegido: requiere sesión de administrador.
 */

export const runtime = "nodejs";

const INK = rgb(0.055, 0.055, 0.055); // #0E0E0E
const MIEL = rgb(0.878, 0.482, 0.055); // #E07B0E

export async function GET(
  _req: Request,
  { params }: { params: { id: string } },
) {
  if (!(await isAdmin())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  const data = await getOrderWithItems(Number(params.id));
  if (!data) {
    return Response.json({ error: "Pedido no encontrado" }, { status: 404 });
  }
  const { order, items } = data;

  const pdf = await PDFDocument.create();
  // A6 vertical: 298 x 420 pt
  const page = pdf.addPage([298, 420]);
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

  const M = 22;
  const W = 298 - M * 2;
  let y = 420 - M;

  const text = (
    s: string,
    size: number,
    f = font,
    color = INK,
    x = M,
  ) => {
    page.drawText(s, { x, y, size, font: f, color });
  };

  const wrap = (s: string, size: number, f = font, maxW = W) => {
    const words = s.split(" ");
    const lines: string[] = [];
    let cur = "";
    for (const w of words) {
      const test = cur ? `${cur} ${w}` : w;
      if (f.widthOfTextAtSize(test, size) > maxW && cur) {
        lines.push(cur);
        cur = w;
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  };

  const line = (gap: number) => {
    y -= gap;
  };

  const rule = () => {
    line(10);
    page.drawLine({
      start: { x: M, y },
      end: { x: M + W, y },
      thickness: 1,
      color: rgb(0.925, 0.906, 0.855),
    });
    line(14);
  };

  // Marca
  text("SATINADOS KUSH HOUSE", 13, bold);
  line(14);
  text("Rótulo de envío", 9, font, MIEL);
  rule();

  // Destinatario
  text("DESTINATARIO", 8, bold, MIEL);
  line(16);
  text(order.customerName, 13, bold);
  line(15);
  text(`C.C. ${order.customerCedula}`, 9);
  line(13);
  text(`Tel. ${order.customerPhone}`, 9);
  line(15);
  for (const l of wrap(order.address, 10)) {
    text(l, 10);
    line(13);
  }
  text(`${order.city}, ${order.department}`, 10, bold);
  rule();

  // Remitente
  text("REMITENTE", 8, bold, MIEL);
  line(14);
  text(SITE.name, 10, bold);
  line(13);
  text(SITE.location, 9);
  line(13);
  text(`WhatsApp ${SITE.whatsappNumber}`, 9);
  rule();

  // Pedido
  text(`Pedido: ${order.reference}`, 9, bold);
  line(15);
  if (order.carrier) {
    text(`Transportadora: ${order.carrier}`, 10, bold, MIEL);
    line(15);
  }
  for (const it of items) {
    for (const l of wrap(`${it.quantity} x ${it.productName}`, 9, font, W)) {
      text(l, 9, font, INK);
      line(12);
    }
  }
  line(2);
  text("Contenido: accesorios / parafernalia.", 7, font, MIEL);

  const bytes = await pdf.save();
  return new Response(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="rotulo-${order.reference}.pdf"`,
    },
  });
}
