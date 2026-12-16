"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/** Carga o borra pedidos de prueba para demostrar el panel de ventas. */
export function SeedOrdersButton({ hasOrders }: { hasOrders: boolean }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const run = async (method: "POST" | "DELETE") => {
    setLoading(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/seed-orders", { method });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error");
      setMsg(
        method === "POST"
          ? `✓ ${data.created} pedidos de prueba cargados.`
          : `✓ ${data.removed} pedidos de prueba borrados.`,
      );
      setTimeout(() => router.refresh(), 800);
    } catch (e) {
      setMsg(`⚠ ${e instanceof Error ? e.message : "Error"}`);
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        onClick={() => run("POST")}
        disabled={loading}
        className="rounded-full border border-linea bg-white px-5 py-2.5 text-sm font-medium text-bosque/80 transition-colors hover:border-salvia disabled:opacity-60"
      >
        {loading ? "Procesando…" : "Cargar pedidos de prueba"}
      </button>
      {hasOrders && (
        <button
          onClick={() => run("DELETE")}
          disabled={loading}
          className="text-sm text-bosque/50 hover:text-red-600 disabled:opacity-60"
        >
          Borrar pedidos de prueba
        </button>
      )}
      {msg && <span className="text-sm text-bosque/70">{msg}</span>}
    </div>
  );
}
