import { getCoupons } from "@/lib/queries";
import { formatCOP } from "@/lib/products";
import { createCoupon, toggleCoupon, deleteCoupon } from "@/app/admin/actions";

export const dynamic = "force-dynamic";

const inputCls =
  "mt-1.5 w-full rounded-xl border border-linea bg-white px-4 py-2.5 text-sm outline-none focus:border-salvia";

function fmtDate(d: Date | null) {
  if (!d) return "Sin vencimiento";
  return new Date(d).toLocaleDateString("es-CO", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function AdminCupones() {
  const list = await getCoupons();
  const now = Date.now();

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-bosque">Cupones</h1>
      <p className="mt-1 text-bosque/55">
        Códigos de descuento que los clientes aplican en el checkout.
      </p>

      {/* Crear cupón */}
      <form
        action={createCoupon}
        className="mt-8 rounded-2xl border border-linea bg-white p-6"
      >
        <h2 className="font-serif text-lg font-semibold text-bosque">
          Nuevo cupón
        </h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block">
            <span className="text-sm font-medium text-bosque/70">Código</span>
            <input
              name="code"
              required
              placeholder="BIENVENIDA10"
              className={`${inputCls} uppercase`}
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-bosque/70">Tipo</span>
            <select name="type" className={inputCls} defaultValue="percent">
              <option value="percent">Porcentaje (%)</option>
              <option value="fixed">Monto fijo (COP)</option>
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-bosque/70">
              Valor (% o $)
            </span>
            <input
              name="value"
              type="number"
              min="1"
              required
              placeholder="10"
              className={inputCls}
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-bosque/70">
              Vence (opcional)
            </span>
            <input name="expiresAt" type="date" className={inputCls} />
          </label>
        </div>
        <p className="mt-3 text-xs text-bosque/45">
          Porcentaje: 1 a 100. Monto fijo: valor en pesos (ej. 15000 = $15.000).
        </p>
        <button className="mt-5 rounded-full bg-bosque px-7 py-3 text-sm font-medium text-marfil hover:scale-[1.02]">
          Crear cupón
        </button>
      </form>

      {/* Lista */}
      <div className="mt-8 overflow-x-auto rounded-2xl border border-linea bg-white">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-linea text-left text-bosque/50">
              <th className="px-5 py-3 font-medium">Código</th>
              <th className="px-5 py-3 font-medium">Descuento</th>
              <th className="px-5 py-3 font-medium">Vence</th>
              <th className="px-5 py-3 font-medium">Estado</th>
              <th className="px-5 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-linea">
            {list.map((c) => {
              const expired = c.expiresAt && new Date(c.expiresAt).getTime() < now;
              return (
                <tr key={c.id} className="align-middle text-bosque/80">
                  <td className="px-5 py-4 font-medium text-bosque">{c.code}</td>
                  <td className="px-5 py-4">
                    {c.type === "percent"
                      ? `${c.value}%`
                      : formatCOP(c.value)}
                  </td>
                  <td className="px-5 py-4">
                    <span className={expired ? "text-red-600" : ""}>
                      {fmtDate(c.expiresAt)}
                      {expired ? " (vencido)" : ""}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    {c.active ? (
                      <span className="rounded-full bg-bruma px-3 py-1 text-xs font-medium text-bosque">
                        Activo
                      </span>
                    ) : (
                      <span className="rounded-full bg-marfil px-3 py-1 text-xs font-medium text-bosque/50">
                        Inactivo
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-4">
                      <form action={toggleCoupon}>
                        <input type="hidden" name="id" value={c.id} />
                        <input
                          type="hidden"
                          name="value"
                          value={(!c.active).toString()}
                        />
                        <button className="text-sm font-medium text-salvia hover:text-bosque">
                          {c.active ? "Desactivar" : "Activar"}
                        </button>
                      </form>
                      <form action={deleteCoupon}>
                        <input type="hidden" name="id" value={c.id} />
                        <button className="text-sm text-bosque/40 hover:text-red-600">
                          Eliminar
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              );
            })}
            {list.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-10 text-center text-sm text-bosque/45"
                >
                  Aún no hay cupones. Crea el primero arriba.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
