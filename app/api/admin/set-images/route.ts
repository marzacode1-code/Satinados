import { sql } from "drizzle-orm";
import { db } from "@/db";
import { isAdmin } from "@/lib/auth";

/**
 * POST /api/admin/set-images
 * Asigna a cada producto su foto estática en /public/fotos/<slug>.jpg.
 * Solo rellena los productos que aún NO tienen imagen (no pisa las que suba
 * la administración después). Protegido por sesión de administrador.
 */

export const runtime = "nodejs";

export async function POST() {
  if (!(await isAdmin())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  try {
    const res = await db.execute(sql`
      UPDATE products
      SET images = ARRAY['/fotos/' || slug || '.jpg'],
          updated_at = now()
      WHERE images IS NULL
         OR array_length(images, 1) IS NULL
      RETURNING slug
    `);
    const rows = (res as unknown as { rows?: { slug: string }[] }).rows ?? [];
    return Response.json({ ok: true, updated: rows.length });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Error" },
      { status: 500 },
    );
  }
}
