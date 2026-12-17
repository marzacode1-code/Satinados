"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { waLink } from "@/lib/site";
import { formatCOP, effectivePrice, type Product } from "@/lib/products";

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const soldOut = product.stock != null && product.stock <= 0;
  if (soldOut) {
    return (
      <button
        disabled
        className="inline-flex w-full cursor-not-allowed items-center justify-center rounded-full bg-ink/10 px-7 py-4 text-sm font-extrabold uppercase tracking-wide text-ink/40 sm:w-auto"
      >
        Agotado
      </button>
    );
  }

  // Sin precio definido → consultar por WhatsApp
  if (product.price == null) {
    const msg = `¡Hola! Quiero consultar por el producto ${product.name}.`;
    return (
      <a
        href={waLink(msg)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-honey w-full sm:w-auto"
      >
        Consultar por WhatsApp
      </a>
    );
  }

  const unit = effectivePrice(product) ?? product.price;

  const handleAdd = () => {
    add({ slug: product.slug, name: product.name, price: unit }, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="flex items-center rounded-full border border-ink/15">
        <button
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="flex h-12 w-12 items-center justify-center rounded-full text-lg text-ink transition-colors hover:bg-honey-50"
          aria-label="Quitar uno"
        >
          −
        </button>
        <span className="w-8 text-center text-sm font-extrabold">{qty}</span>
        <button
          onClick={() =>
            setQty((q) =>
              product.stock != null ? Math.min(product.stock, q + 1) : q + 1,
            )
          }
          className="flex h-12 w-12 items-center justify-center rounded-full text-lg text-ink transition-colors hover:bg-honey-50"
          aria-label="Agregar uno"
        >
          +
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-1">
        <button onClick={handleAdd} className="btn-honey">
          {added ? "¡Agregado! ✓" : `Agregar · ${formatCOP(unit * qty)}`}
        </button>
        {product.stock != null && product.stock <= 5 && (
          <span className="text-xs font-semibold text-honey-600">
            ¡Quedan solo {product.stock}!
          </span>
        )}
      </div>
    </div>
  );
}
