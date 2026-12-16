import Link from "next/link";
import { getAllProductsAdmin } from "@/lib/queries";
import { formatCOP } from "@/lib/products";
import { toggleFlag } from "@/app/admin/actions";
import { DeleteProductButton } from "@/components/admin/DeleteProductButton";

export const dynamic = "force-dynamic";

export default async function AdminProductos() {
  const items = await getAllProductsAdmin();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-bosque">
            Productos
          </h1>
          <p className="mt-1 text-bosque/55">{items.length} productos en total.</p>
        </div>
        <Link
          href="/admin/productos/nuevo"
          className="rounded-full bg-bosque px-6 py-3 text-sm font-medium text-marfil hover:scale-[1.02]"
        >
          + Nuevo producto
        </Link>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-linea bg-white">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-linea text-left text-bosque/50">
              <th className="px-5 py-3 font-medium">Producto</th>
              <th className="px-5 py-3 font-medium">Categoría</th>
              <th className="px-5 py-3 font-medium">Precio</th>
              <th className="px-5 py-3 font-medium">Cantidad</th>
              <th className="px-5 py-3 font-medium">Activo</th>
              <th className="px-5 py-3 font-medium">Destacado</th>
              <th className="px-5 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-linea">
            {items.map((p) => (
              <tr key={p.id} className="text-bosque/80">
                <td className="px-5 py-3">
                  <span className="font-medium text-bosque">{p.name}</span>
                </td>
                <td className="px-5 py-3">{p.category}</td>
                <td className="px-5 py-3">{formatCOP(p.price)}</td>
                <td className="px-5 py-3">
                  {p.stock == null ? (
                    <span className="text-bosque/40">Sin control</span>
                  ) : p.stock <= 0 ? (
                    <span className="font-medium text-red-600">Agotado</span>
                  ) : (
                    <span className="text-bosque">{p.stock}</span>
                  )}
                </td>
                <td className="px-5 py-3">
                  <FlagToggle id={p.id} field="active" value={p.active} onLabel="Sí" offLabel="Oculto" />
                </td>
                <td className="px-5 py-3">
                  <FlagToggle id={p.id} field="featured" value={p.featured} onLabel="Sí" offLabel="No" />
                </td>
                <td className="px-5 py-3 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <Link
                      href={`/admin/productos/${p.id}`}
                      className="font-medium text-salvia hover:text-bosque"
                    >
                      Editar
                    </Link>
                    <DeleteProductButton id={p.id} name={p.name} />
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-10 text-center text-sm text-bosque/45"
                >
                  Aún no hay productos. Inicializa la base de datos desde el
                  Resumen o crea el primero.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function FlagToggle({
  id,
  field,
  value,
  onLabel,
  offLabel,
}: {
  id: number;
  field: "active" | "featured";
  value: boolean;
  onLabel: string;
  offLabel: string;
}) {
  return (
    <form action={toggleFlag}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="field" value={field} />
      <input type="hidden" name="value" value={(!value).toString()} />
      <button
        className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
          value
            ? "bg-bruma text-bosque hover:bg-honey-200"
            : "bg-marfil text-bosque/40 hover:bg-bruma"
        }`}
      >
        {value ? onLabel : offLabel}
      </button>
    </form>
  );
}
