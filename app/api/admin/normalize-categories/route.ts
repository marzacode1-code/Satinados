import { revalidatePath } from "next/cache";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { isAdmin } from "@/lib/auth";

/**
 * POST /api/admin/normalize-categories
 * Renombra las categorías largas a nombres cortos en todos los productos.
 * Idempotente: si ya están cortas, no cambia nada. Requiere sesión admin.
 */
export const runtime = "nodejs";

const MAP: [string, string][] = [
  ["Cápsulas / cartuchos", "Cápsulas"],
  ["Vaporizadores de THC listos para usar / disposables", "Vaporizadores"],
  ["Baterías para cápsulas", "Baterías"],
  ["Dispositivos herbales", "Herbales"],
  ["Extracciones sólidas y semisólidas", "Concentrados"],
  ["Parafernalia, accesorios y repuestos", "Parafernalia"],
];

export async function POST() {
  if (!(await isAdmin())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  try {
    let updated = 0;
    for (const [from, to] of MAP) {
      const res = await db.execute(
        sql`UPDATE ${products} SET category = ${to}, updated_at = now() WHERE category = ${from}`,
      );
      updated += (res as unknown as { rowCount?: number }).rowCount ?? 0;
    }
    revalidatePath("/admin/productos");
    revalidatePath("/productos");
    revalidatePath("/");
    return Response.json({ ok: true, updated });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Error" },
      { status: 500 },
    );
  }
}
