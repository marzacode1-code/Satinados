"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SeguimientoPage() {
  const router = useRouter();
  const [ref, setRef] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = ref.trim();
    if (r) router.push(`/pedido/${encodeURIComponent(r)}`);
  };

  return (
    <section className="mx-auto max-w-lg px-5 pb-20 pt-16 text-center sm:px-8">
      <p className="font-body text-sm font-extrabold uppercase tracking-[0.25em] text-honey-600">
        Seguimiento
      </p>
      <h1 className="mt-4 font-display text-4xl tracking-wide text-ink md:text-5xl">
        Sigue tu pedido
      </h1>
      <p className="mt-4 font-body font-medium text-ink/85">
        Escribe el número de tu pedido para ver en qué estado va.
      </p>

      <form onSubmit={submit} className="mt-8 flex flex-col gap-3 sm:flex-row">
        <input
          value={ref}
          onChange={(e) => setRef(e.target.value.trim())}
          placeholder="Número de pedido (ej. SKH-…)"
          className="flex-1 rounded-full border border-ink/15 bg-white px-5 py-3.5 text-sm font-medium text-ink outline-none placeholder:text-ink/55 focus:border-honey-400"
          autoFocus
        />
        <button type="submit" disabled={!ref.trim()} className="btn-honey disabled:opacity-50">
          Ver estado →
        </button>
      </form>

      <p className="mt-5 font-body text-xs text-ink/65">
        El número de pedido te llega en el correo de confirmación de tu compra.
      </p>
    </section>
  );
}
