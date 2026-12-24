import Link from "next/link";
import { getDashboardStats } from "@/lib/queries";
import { formatCOP } from "@/lib/products";
import { SetupButton } from "@/components/admin/SetupButton";
import { SeedOrdersButton } from "@/components/admin/SeedOrdersButton";
import { ImportCatalogButton } from "@/components/admin/ImportCatalogButton";

export const dynamic = "force-dynamic";

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-linea bg-white p-6">
      <p className="text-sm text-bosque/55">{label}</p>
      <p className="mt-2 font-serif text-3xl font-semibold text-bosque">{value}</p>
    </div>
  );
}

export default async function AdminDashboard() {
  const s = await getDashboardStats();

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-bosque">Resumen</h1>
      <p className="mt-1 text-bosque/55">Vista general de tu tienda.</p>

      {!s.dbReady && (
        <div className="mt-8 rounded-2xl border border-arena/40 bg-arena/10 p-6">
          <h2 className="font-serif text-xl font-semibold text-bosque">
            Inicializa la base de datos
          </h2>
          <p className="mt-2 text-sm text-bosque/65">
            Crea las tablas y carga el catálogo inicial. Solo necesitas hacerlo
            una vez (requiere configurar <code>DATABASE_URL</code>).
          </p>
          <div className="mt-4">
            <SetupButton compact />
          </div>
        </div>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Productos activos" value={`${s.activeProducts} / ${s.totalProducts}`} />
        <Stat label="Pedidos totales" value={s.totalOrders} />
        <Stat label="Ventas pagadas" value={s.approvedOrders} />
        <Stat label="Ingresos (pagados)" value={formatCOP(s.revenue)} />
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/admin/productos"
          className="rounded-full bg-bosque px-6 py-3 text-sm font-medium text-marfil hover:scale-[1.02]"
        >
          Gestionar productos
        </Link>
        <Link
          href="/admin/ventas"
          className="rounded-full border border-linea bg-white px-6 py-3 text-sm font-medium text-bosque/80 hover:border-salvia"
        >
          Ver ventas
        </Link>
      </div>

      {s.dbReady && (
        <div className="mt-10 rounded-2xl border border-linea bg-white p-6">
          <h2 className="font-serif text-lg font-semibold text-bosque">
            Herramientas
          </h2>
          <p className="mt-1 text-sm text-bosque/55">
            Actualizar la base de datos (tablas y catálogo) o cargar pedidos de
            prueba para ver cómo luce el panel de ventas.
          </p>
          <div className="mt-4 space-y-3">
            <SetupButton compact />
            <SeedOrdersButton hasOrders={s.totalOrders > 0} />
            <ImportCatalogButton />
          </div>
        </div>
      )}

      <p className="mt-10 text-sm text-bosque/45">
        El reporte de ventas en Excel y los rótulos de envío en PDF están en la
        sección Ventas. Los correos automáticos de compra se activan cuando se
        agregue la llave de Resend (igual que los pagos de Wompi).
      </p>
    </div>
  );
}
