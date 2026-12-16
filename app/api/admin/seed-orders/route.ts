import { isAdmin } from "@/lib/auth";
import { seedTestOrders, clearTestOrders } from "@/lib/queries";

/**
 * POST   /api/admin/seed-orders  → carga pedidos ficticios de prueba
 * DELETE /api/admin/seed-orders  → borra los pedidos de prueba (TEST-%)
 * Solo para demostrar el panel; protegido por sesión de administrador.
 */

export const runtime = "nodejs";

export async function POST() {
  if (!(await isAdmin())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  try {
    const created = await seedTestOrders();
    return Response.json({ ok: true, created });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Error" },
      { status: 500 },
    );
  }
}

export async function DELETE() {
  if (!(await isAdmin())) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }
  try {
    const removed = await clearTestOrders();
    return Response.json({ ok: true, removed });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "Error" },
      { status: 500 },
    );
  }
}
