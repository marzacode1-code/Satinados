"use client";

import { useMemo, useState, useTransition } from "react";
import { formatCOP } from "@/lib/products";
import { setFulfillment } from "@/app/admin/actions";

export type VentaRow = {
  id: number;
  reference: string;
  createdAt: string; // ISO
  customerName: string;
  city: string;
  department: string;
  carrier?: string | null;
  total: number;
  status: string;
  fulfillment: string;
  items: { id: number; quantity: number; productName: string }[];
};

const ESTADO: Record<string, { label: string; cls: string }> = {
  APPROVED: { label: "Pagado", cls: "bg-bruma text-bosque" },
  PENDING: { label: "Pendiente", cls: "bg-arena/15 text-arena" },
  DECLINED: { label: "Rechazado", cls: "bg-red-50 text-red-700" },
  VOIDED: { label: "Anulado", cls: "bg-marfil text-bosque/50" },
  ERROR: { label: "Error", cls: "bg-red-50 text-red-700" },
};

const ENVIO: { value: string; label: string }[] = [
  { value: "preparando", label: "Preparando" },
  { value: "enviado", label: "En camino" },
  { value: "entregado", label: "Entregado" },
  { value: "cancelado", label: "Cancelado" },
];

const ENVIO_CLS: Record<string, string> = {
  preparando: "border-arena/50 text-arena",
  enviado: "border-salvia/60 text-salvia",
  entregado: "border-bosque/40 text-bosque",
  cancelado: "border-red-300 text-red-600",
};

/** Selector de estado de envío por fila (optimista + server action). */
function EnvioSelect({ id, value }: { id: number; value: string }) {
  const [val, setVal] = useState(value);
  const [pending, start] = useTransition();
  return (
    <select
      value={val}
      disabled={pending}
      onChange={(e) => {
        const v = e.target.value;
        setVal(v);
        start(() => setFulfillment(id, v));
      }}
      className={`rounded-full border bg-white px-3 py-1.5 text-xs font-medium outline-none focus:ring-2 focus:ring-salvia/40 disabled:opacity-50 ${
        ENVIO_CLS[val] ?? "border-linea text-bosque/70"
      }`}
    >
      {ENVIO.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function VentasTable({ rows }: { rows: VentaRow[] }) {
  const [q, setQ] = useState("");
  const [pago, setPago] = useState("ALL");
  const [envio, setEnvio] = useState("ALL");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (pago !== "ALL" && r.status !== pago) return false;
      if (envio !== "ALL" && r.fulfillment !== envio) return false;
      if (needle) {
        const hay =
          r.customerName.toLowerCase().includes(needle) ||
          r.reference.toLowerCase().includes(needle) ||
          r.city.toLowerCase().includes(needle) ||
          r.items.some((it) => it.productName.toLowerCase().includes(needle));
        if (!hay) return false;
      }
      return true;
    });
  }, [rows, q, pago, envio]);

  return (
    <>
      {/* Barra de búsqueda y filtros */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar por cliente, referencia, ciudad o producto…"
          className="min-w-[240px] flex-1 rounded-full border border-linea bg-white px-4 py-2.5 text-sm text-bosque outline-none focus:ring-2 focus:ring-salvia/40"
        />
        <select
          value={pago}
          onChange={(e) => setPago(e.target.value)}
          className="rounded-full border border-linea bg-white px-4 py-2.5 text-sm text-bosque/80 outline-none focus:ring-2 focus:ring-salvia/40"
        >
          <option value="ALL">Pago: todos</option>
          <option value="APPROVED">Pagado</option>
          <option value="PENDING">Pendiente</option>
          <option value="DECLINED">Rechazado</option>
          <option value="VOIDED">Anulado</option>
          <option value="ERROR">Error</option>
        </select>
        <select
          value={envio}
          onChange={(e) => setEnvio(e.target.value)}
          className="rounded-full border border-linea bg-white px-4 py-2.5 text-sm text-bosque/80 outline-none focus:ring-2 focus:ring-salvia/40"
        >
          <option value="ALL">Envío: todos</option>
          {ENVIO.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <p className="mt-3 text-xs text-bosque/45">
        Mostrando {filtered.length} de {rows.length} pedidos.
      </p>

      <div className="mt-3 overflow-x-auto rounded-2xl border border-linea bg-white">
        <table className="w-full min-w-[920px] text-sm">
          <thead>
            <tr className="border-b border-linea text-left text-bosque/50">
              <th className="px-5 py-3 font-medium">Fecha</th>
              <th className="px-5 py-3 font-medium">Cliente</th>
              <th className="px-5 py-3 font-medium">Productos</th>
              <th className="px-5 py-3 font-medium">Monto</th>
              <th className="px-5 py-3 font-medium">Pago</th>
              <th className="px-5 py-3 font-medium">Envío</th>
              <th className="px-5 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-linea">
            {filtered.map((r) => {
              const d = new Date(r.createdAt);
              const est = ESTADO[r.status] ?? {
                label: r.status,
                cls: "bg-marfil text-bosque/50",
              };
              return (
                <tr key={r.id} className="align-top text-bosque/80">
                  <td className="whitespace-nowrap px-5 py-4">
                    <div className="text-bosque">
                      {d.toLocaleDateString("es-CO")}
                    </div>
                    <div className="text-xs text-bosque/45">
                      {d.toLocaleTimeString("es-CO", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                    <div className="mt-1 text-[11px] text-bosque/35">
                      {r.reference}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-medium text-bosque">
                      {r.customerName}
                    </div>
                    <div className="text-xs text-bosque/45">
                      {r.city}, {r.department}
                    </div>
                    {r.carrier && (
                      <div className="mt-1 inline-block rounded-full bg-bruma px-2 py-0.5 text-[11px] font-medium text-bosque/70">
                        🚚 {r.carrier}
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    {r.items.map((it) => (
                      <div key={it.id} className="text-xs">
                        {it.quantity} × {it.productName}
                      </div>
                    ))}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 font-medium text-bosque">
                    {formatCOP(r.total)}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${est.cls}`}
                    >
                      {est.label}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <EnvioSelect id={r.id} value={r.fulfillment} />
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-right">
                    <a
                      href={`/api/admin/pedidos/${r.id}/rotulo`}
                      target="_blank"
                      className="font-medium text-salvia hover:text-bosque"
                    >
                      Rótulo PDF ↗
                    </a>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-10 text-center text-sm text-bosque/45"
                >
                  No hay pedidos que coincidan con la búsqueda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
