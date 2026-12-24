"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/** Importa el catálogo real del cliente (190 productos con precio y stock). */
export function ImportCatalogButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const run = async () => {
    setLoading(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/import-catalog", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error");
      setMsg(
        `✓ ${data.inserted} productos importados` +
          (data.skipped ? ` · ${data.skipped} ya existían` : ""),
      );
      setTimeout(() => router.refresh(), 1000);
    } catch (e) {
      setMsg(`⚠ ${e instanceof Error ? e.message : "Error"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        onClick={run}
        disabled={loading}
        className="rounded-full border border-linea bg-white px-5 py-2.5 text-sm font-medium text-bosque/80 transition-colors hover:border-salvia disabled:opacity-60"
      >
        {loading ? "Importando…" : "Importar catálogo (190 productos)"}
      </button>
      {msg && <span className="text-sm text-bosque/70">{msg}</span>}
    </div>
  );
}
