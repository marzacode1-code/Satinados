"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import { CATEGORIES, type Product } from "@/lib/products";

const FILTERS = ["Todos", ...CATEGORIES] as const;

export function CatalogGrid({ products }: { products: Product[] }) {
  const [active, setActive] = useState<string>("Todos");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return products.filter((p) => {
      if (active !== "Todos" && p.category !== active) return false;
      if (needle) {
        const hay =
          p.name.toLowerCase().includes(needle) ||
          p.tagline.toLowerCase().includes(needle) ||
          p.category.toLowerCase().includes(needle);
        if (!hay) return false;
      }
      return true;
    });
  }, [products, active, q]);

  return (
    <div>
      {/* Buscador */}
      <div className="mb-6">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar producto…"
          className="w-full max-w-sm rounded-full border border-ink/15 bg-white px-5 py-3 text-sm font-medium text-ink outline-none placeholder:text-ink/55 focus:border-honey-400"
        />
      </div>

      {/* Filtros por categoría */}
      <div className="flex flex-wrap gap-2.5">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`rounded-full border px-5 py-2 text-sm font-semibold uppercase tracking-wide transition-colors ${
              active === f
                ? "border-ink bg-ink text-honey-400"
                : "border-ink/15 text-ink/85 hover:border-honey-400 hover:text-ink"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center font-body text-ink/70">
          No encontramos productos con esos criterios.
        </p>
      )}

      <p className="mt-10 font-body text-sm text-ink/70">
        {filtered.length} {filtered.length === 1 ? "producto" : "productos"}
      </p>
    </div>
  );
}
