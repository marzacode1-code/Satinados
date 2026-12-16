import { buildOrderLines, validateCoupon } from "@/lib/queries";

/**
 * POST /api/cupon
 * Body: { items: [{ slug, quantity }], code: string }
 * Calcula el subtotal en el servidor y valida el cupón. Devuelve el descuento
 * y el total final (o el motivo si no es válido).
 */
export async function POST(req: Request) {
  let body: { items?: { slug: string; quantity: number }[]; code?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ valid: false, reason: "Solicitud inválida." }, { status: 400 });
  }

  const { totalCents } = await buildOrderLines(body.items ?? []);
  const subtotal = Math.round(totalCents / 100);
  if (subtotal <= 0) {
    return Response.json({ valid: false, reason: "Tu carrito está vacío." });
  }

  const check = await validateCoupon(body.code ?? "", subtotal);
  if (!check.valid) {
    return Response.json({ valid: false, reason: check.reason, subtotal });
  }

  return Response.json({
    valid: true,
    code: check.code,
    type: check.type,
    value: check.value,
    discount: check.discount,
    subtotal,
    total: Math.max(0, subtotal - check.discount),
  });
}
