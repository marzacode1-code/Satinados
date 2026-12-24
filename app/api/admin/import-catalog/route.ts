import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { products } from "@/db/schema";
import { isAdmin } from "@/lib/auth";
import { CATALOG } from "./catalog";

/**
 * POST /api/admin/import-catalog
 * Inserta el catálogo real del cliente (nombre, categoría, precio, stock).
 * Es IDEMPOTENTE: omite los productos cuyo slug ya existe, así que se puede
 * correr varias veces sin duplicar. No toca los productos ya existentes.
 * Protegido: requiere sesión de administrador.
 */
export const runtime = "nodejs";

export async function POST() {
  if (!(await isAdmin())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  try {
    const existing = await db.select({ slug: products.slug }).from(products);
    const have = new Set(existing.map((r) => r.slug));

    const toInsert = CATALOG.filter((p) => !have.has(p.slug)).map((p) => ({
      slug: p.slug,
      name: p.name,
      category: p.category,
      pillar: p.pillar,
      tagline: "",
      description: "",
      contains: [] as string[],
      images: [] as string[],
      price: p.price,
      discount: null as number | null,
      stock: p.stock,
      featured: false,
      active: true,
      sortOrder: 999,
    }));

    // Inserta por lotes para no exceder límites de parámetros.
    for (let i = 0; i < toInsert.length; i += 50) {
      await db.insert(products).values(toInsert.slice(i, i + 50));
    }

    revalidatePath("/admin/productos");
    revalidatePath("/productos");
    revalidatePath("/");

    return Response.json({
      ok: true,
      inserted: toInsert.length,
      skipped: CATALOG.length - toInsert.length,
      total: CATALOG.length,
    });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Error" },
      { status: 500 },
    );
  }
}
