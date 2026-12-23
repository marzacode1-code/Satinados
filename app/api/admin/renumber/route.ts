import { sql } from "drizzle-orm";
import { db } from "@/db";
import { isAdmin } from "@/lib/auth";

/**
 * POST /api/admin/renumber
 * Renombra TODOS los productos a "Producto 1", "Producto 2", ... de forma
 * consecutiva, ordenados por id (el mismo orden en que aparecen en la lista
 * del panel). NO toca imágenes, precios, categorías, slug ni ningún otro
 * campo: solo el nombre. Protegido: requiere sesión de administrador.
 */
export const runtime = "nodejs";

export async function POST() {
  if (!(await isAdmin())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  try {
    const res = await db.execute(sql`
      WITH ordered AS (
        SELECT id, ROW_NUMBER() OVER (ORDER BY id) AS rn
        FROM products
      )
      UPDATE products p
      SET name = 'Producto ' || o.rn, updated_at = now()
      FROM ordered o
      WHERE p.id = o.id
      RETURNING p.id, p.name
    `);
    const rows =
      (res as unknown as { rows?: { id: number; name: string }[] }).rows ?? [];
    return Response.json({ ok: true, updated: rows.length });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Error" },
      { status: 500 },
    );
  }
}
