"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatCOP } from "@/lib/products";

export default function CarritoPage() {
  const { items, total, count, setQuantity, remove, clear } = useCart();

  if (count === 0) {
    return (
      <section className="mx-auto flex max-w-2xl flex-col items-center px-5 pb-32 pt-24 text-center sm:px-8">
        <h1 className="font-display text-4xl tracking-wide text-ink">
          Tu carrito está vacío
        </h1>
        <p className="mt-4 font-body text-ink/60">
          Explora el catálogo de Satinados y encuentra lo tuyo.
        </p>
        <Link href="/productos" className="btn-honey mt-8">
          Ver productos
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-5 pb-28 pt-14 sm:px-8">
      <h1 className="font-display text-4xl tracking-wide text-ink md:text-5xl">
        Tu carrito
      </h1>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {items.map((item) => (
            <div key={item.slug} className="flex items-center gap-4 py-5">
              <div className="flex-1">
                <h2 className="font-display text-lg tracking-wide text-ink">
                  {item.name}
                </h2>
                <p className="mt-1 font-body text-sm text-ink/55">
                  {formatCOP(item.price)} c/u
                </p>
              </div>

              <div className="flex items-center rounded-full border border-ink/15">
                <button
                  onClick={() => setQuantity(item.slug, item.quantity - 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-ink hover:bg-honey-50"
                  aria-label="Quitar uno"
                >
                  −
                </button>
                <span className="w-7 text-center text-sm font-extrabold">
                  {item.quantity}
                </span>
                <button
                  onClick={() => setQuantity(item.slug, item.quantity + 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-ink hover:bg-honey-50"
                  aria-label="Agregar uno"
                >
                  +
                </button>
              </div>

              <span className="w-28 text-right text-sm font-extrabold text-ink">
                {formatCOP(item.price * item.quantity)}
              </span>

              <button
                onClick={() => remove(item.slug)}
                className="text-ink/40 transition-colors hover:text-honey-600"
                aria-label={`Quitar ${item.name}`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                  <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                </svg>
              </button>
            </div>
          ))}

          <button
            onClick={clear}
            className="py-4 font-body text-sm text-ink/50 hover:text-ink"
          >
            Vaciar carrito
          </button>
        </div>

        <div className="h-fit rounded-3xl bg-honey-50 p-7">
          <h2 className="font-display text-2xl tracking-wide text-ink">Resumen</h2>
          <div className="mt-6 flex items-center justify-between border-b border-ink/10 pb-5 font-body text-ink/70">
            <span>Productos ({count})</span>
            <span>{formatCOP(total)}</span>
          </div>
          <div className="mt-5 flex items-center justify-between text-lg font-extrabold text-ink">
            <span>Total</span>
            <span>{formatCOP(total)}</span>
          </div>
          <p className="mt-2 font-body text-xs text-ink/50">
            Eliges tu transportadora en el siguiente paso.
          </p>

          <Link href="/checkout" className="btn-honey mt-7 w-full">
            Finalizar compra →
          </Link>
          <p className="mt-4 text-center font-body text-xs text-ink/45">
            Pago en línea con tarjeta, PSE y Nequi (vía Wompi).
          </p>
        </div>
      </div>
    </section>
  );
}
