import type { Metadata } from "next";
import Link from "next/link";
import { getOrderByReference } from "@/lib/queries";
import { formatCOP } from "@/lib/products";
import { waLink } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Seguimiento de pedido",
  robots: { index: false, follow: false },
};

const PASOS = [
  {
    key: "preparando",
    label: "Preparando tu pedido",
    desc: "Confirmamos tu pago y estamos empacando tus productos.",
  },
  { key: "enviado", label: "En camino", desc: "Tu pedido salió hacia tu dirección." },
  { key: "entregado", label: "Entregado", desc: "¡Tu pedido llegó a destino!" },
];

export default async function SeguimientoPedido({
  params,
}: {
  params: { reference: string };
}) {
  const data = await getOrderByReference(decodeURIComponent(params.reference));

  if (!data) {
    return (
      <section className="mx-auto max-w-lg px-5 pb-20 pt-16 sm:px-8">
        <div className="rounded-2xl border border-ink/10 bg-white p-7 text-center">
          <h1 className="font-display text-2xl tracking-wide text-ink">
            No encontramos ese pedido
          </h1>
          <p className="mt-2 font-body text-sm text-ink/60">
            Revisa que el número de referencia sea correcto. Si acabas de comprar,
            puede tardar unos minutos en aparecer.
          </p>
          <Link href="/" className="btn-honey mt-5">
            Volver al inicio
          </Link>
        </div>
      </section>
    );
  }

  const { order, items } = data;
  const paid = order.status === "APPROVED";
  const fulfillment = order.fulfillment ?? "preparando";
  const cancelado = fulfillment === "cancelado";
  const delivered = paid && fulfillment === "entregado";
  const pagoProblema = ["DECLINED", "VOIDED", "ERROR"].includes(order.status);

  let current = -1;
  if (paid) {
    if (fulfillment === "preparando") current = 0;
    else if (fulfillment === "enviado") current = 1;
    else if (fulfillment === "entregado") current = 2;
  }

  const fecha = new Date(order.createdAt).toLocaleDateString("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Bogota",
  });

  return (
    <section className="mx-auto max-w-lg px-5 pb-16 pt-14 sm:px-8">
      <div className="mb-6 text-center">
        <p className="font-body text-sm font-extrabold uppercase tracking-[0.25em] text-honey-600">
          Seguimiento
        </p>
      </div>

      <div className="rounded-2xl border border-ink/10 bg-white p-7">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-body text-xs uppercase tracking-wide text-ink/40">Referencia</p>
            <p className="font-semibold text-ink">{order.reference}</p>
          </div>
          <div className="text-right">
            <p className="font-body text-xs uppercase tracking-wide text-ink/40">Fecha</p>
            <p className="font-body text-sm text-ink/70">{fecha}</p>
          </div>
        </div>

        {cancelado ? (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-center">
            <p className="font-semibold text-red-700">Pedido cancelado</p>
            <p className="mt-1 font-body text-sm text-red-600/80">
              Este pedido fue cancelado. Si crees que es un error, escríbenos por WhatsApp.
            </p>
          </div>
        ) : (
          <>
            {pagoProblema && (
              <div className="mt-6 rounded-xl border border-honey-400/40 bg-honey-50 p-4 text-center font-body text-sm text-ink/70">
                Tuvimos un problema con el pago de este pedido. Escríbenos por
                WhatsApp para ayudarte a completarlo.
              </div>
            )}

            {!paid && !pagoProblema && (
              <div className="mt-6 rounded-xl border border-honey-400/30 bg-honey-50 p-4 text-center font-body text-sm text-ink/70">
                Estamos confirmando tu pago. En cuanto se confirme, verás aquí el
                avance de tu pedido.
              </div>
            )}

            <ol className="mt-7 space-y-0">
              {PASOS.map((paso, i) => {
                const done = i < current || delivered;
                const active = i === current && !delivered;
                const isLast = i === PASOS.length - 1;
                return (
                  <li key={paso.key} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-xs ${
                          done
                            ? "border-ink bg-ink text-honey-400"
                            : active
                              ? "border-honey-500 bg-honey-50 text-honey-600"
                              : "border-ink/15 bg-white text-ink/30"
                        }`}
                      >
                        {done ? "✓" : i + 1}
                      </span>
                      {!isLast && (
                        <span
                          className={`my-1 w-0.5 flex-1 ${i < current ? "bg-ink/40" : "bg-ink/10"}`}
                          style={{ minHeight: 28 }}
                        />
                      )}
                    </div>
                    <div className={`pb-6 ${isLast ? "pb-0" : ""}`}>
                      <p className={`font-body text-sm font-semibold ${done || active ? "text-ink" : "text-ink/35"}`}>
                        {paso.label}
                        {active && (
                          <span className="ml-2 rounded-full bg-honey-100 px-2 py-0.5 text-[11px] font-semibold text-honey-700">
                            En curso
                          </span>
                        )}
                      </p>
                      <p className={`mt-0.5 font-body text-xs ${done || active ? "text-ink/55" : "text-ink/30"}`}>
                        {paso.desc}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </>
        )}
      </div>

      <div className="mt-5 rounded-2xl border border-ink/10 bg-white p-7">
        <h2 className="font-display text-lg tracking-wide text-ink">Tu pedido</h2>
        <div className="mt-4 space-y-2">
          {items.map((it) => (
            <div key={it.id} className="flex justify-between font-body text-sm text-ink/75">
              <span>{it.quantity} × {it.productName}</span>
              <span>{formatCOP(it.unitPrice * it.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between border-t border-ink/10 pt-4 font-semibold text-ink">
          <span>Total</span>
          <span>{formatCOP(order.total)}</span>
        </div>
        <p className="mt-4 font-body text-xs text-ink/45">
          Envío a {order.city}, {order.department}
          {order.carrier ? ` · ${order.carrier}` : ""}.
        </p>
      </div>

      <p className="mt-8 text-center font-body text-xs text-ink/40">
        ¿Dudas con tu pedido?{" "}
        <a href={waLink("Hola, quiero consultar por mi pedido")} className="font-semibold text-honey-600 hover:text-ink">
          Escríbenos por WhatsApp
        </a>
      </p>
    </section>
  );
}
