import { getOrdersWithItems } from "@/lib/queries";
import { VentasTable, type VentaRow } from "@/components/admin/VentasTable";

export const dynamic = "force-dynamic";

export default async function AdminVentas() {
  const data = await getOrdersWithItems(300);
  const hasOrders = data.length > 0;

  const rows: VentaRow[] = data.map(({ order, items }) => ({
    id: order.id,
    reference: order.reference,
    createdAt: new Date(order.createdAt).toISOString(),
    customerName: order.customerName,
    city: order.city,
    department: order.department,
    carrier: order.carrier ?? null,
    total: order.total,
    status: order.status,
    fulfillment: order.fulfillment ?? "preparando",
    items: items.map((it) => ({
      id: it.id,
      quantity: it.quantity,
      productName: it.productName,
    })),
  }));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-bosque">Ventas</h1>
          <p className="mt-1 text-bosque/55">{data.length} pedidos en total.</p>
        </div>
        {hasOrders && (
          <a
            href="/api/admin/ventas/excel"
            className="rounded-full bg-bosque px-6 py-3 text-sm font-medium text-marfil hover:scale-[1.02]"
          >
            ↓ Descargar Excel
          </a>
        )}
      </div>

      {!hasOrders ? (
        <div className="mt-8 rounded-2xl border border-arena/40 bg-arena/10 p-6">
          <h2 className="font-serif text-xl font-semibold text-bosque">
            Aún no hay ventas
          </h2>
          <p className="mt-2 text-sm text-bosque/65">
            Cuando se activen los pagos de Wompi, cada compra aparecerá aquí con
            su rótulo de envío.
          </p>
        </div>
      ) : (
        <VentasTable rows={rows} />
      )}
    </div>
  );
}
