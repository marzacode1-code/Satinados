import { eq } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { products as catalog } from "@/lib/products";
import { isAdmin } from "@/lib/auth";

/**
 * POST /api/admin/sync-prices
 * Pone el precio de cada producto en la base de datos igual al de la lista
 * del código (lib/products.ts). Protegido: requiere sesión de admin.
 * Reutilizable: para cambiar precios, se edita el código y se corre esto.
 */
export async function POST() {
  if (!(await isAdmin())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  try {
    let updated = 0;
    for (const p of catalog) {
      await db
        .update(products)
        .set({ price: p.price })
        .where(eq(products.slug, p.slug));
      updated++;
    }
    return Response.json({ ok: true, updated });
  } catch (e) {
    console.error("[sync-prices]", e);
    return Response.json({ error: "Error al sincronizar precios" }, { status: 500 });
  }
}
