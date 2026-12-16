"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function SetupButton({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const run = async () => {
    setLoading(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/setup", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error");
      setMsg(`✓ Base de datos actualizada (${data.products} productos).`);
      setTimeout(() => router.refresh(), 1000);
    } catch (e) {
      setMsg(`⚠ ${e instanceof Error ? e.message : "Error"}`);
      setLoading(false);
    }
  };

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={run}
          disabled={loading}
          className="rounded-full border border-linea bg-white px-5 py-2.5 text-sm font-medium text-bosque/80 transition-colors hover:border-salvia disabled:opacity-60"
        >
          {loading ? "Actualizando…" : "Actualizar base de datos"}
        </button>
        {msg && <span className="text-sm text-bosque/70">{msg}</span>}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-arena/40 bg-arena/10 p-6">
      <h2 className="font-serif text-xl font-semibold text-bosque">
        Inicializar la base de datos
      </h2>
      <p className="mt-2 text-sm text-bosque/65">
        Crea las tablas y carga el catálogo inicial. Solo necesitas hacerlo una
        vez.
      </p>
      <button
        onClick={run}
        disabled={loading}
        className="mt-5 rounded-full bg-bosque px-6 py-3 text-sm font-medium text-marfil transition-transform hover:scale-[1.02] disabled:opacity-60"
      >
        {loading ? "Inicializando…" : "Inicializar ahora"}
      </button>
      {msg && <p className="mt-4 text-sm text-bosque/80">{msg}</p>}
    </div>
  );
}
