import { db } from "@/db";
import { products } from "@/db/schema";
import { inArray } from "drizzle-orm";
import { effectivePrice } from "@/lib/products";

/**
 * POST /api/precios
 * Body: { slugs: string[] }
 * Devuelve el precio VIGENTE de cada producto (con su descuento actual aplicado)
 * y si sigue disponible. Lo usa el carrito/checkout para mostrar siempre el
 * precio del día, no el que tenía cuando se agregó.
 */
export async function POST(req: Request) {
  let body: { slugs?: string[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ items: [] });
  }

  const slugs = (body.slugs ?? [])
    .filter((s): s is string => typeof s === "string")
    .slice(0, 100);
  if (slugs.length === 0) return Response.json({ items: [] });

  try {
    const rows = await db
      .select({
        slug: products.slug,
        name: products.name,
        price: products.price,
        discount: products.discount,
        active: products.active,
        stock: products.stock,
      })
      .from(products)
      .where(inArray(products.slug, slugs));

    const items = rows.map((r) => {
      const soldOut = r.stock != null && r.stock <= 0;
      return {
        slug: r.slug,
        name: r.name,
        price: effectivePrice(r), // precio del día, con descuento vigente
        available: r.active && !soldOut && r.price != null,
      };
    });

    return Response.json({ items });
  } catch {
    return Response.json({ items: [] });
  }
}
