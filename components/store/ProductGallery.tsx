"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Galería del detalle de producto: imagen principal + miniaturas (hasta 3).
 * Sin imágenes → muestra el monograma SKH como placeholder.
 */
export function ProductGallery({
  images,
  category,
  name,
}: {
  images: string[];
  category: string;
  name: string;
}) {
  const [active, setActive] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-honey-50">
        <div className="absolute inset-0 flex items-center justify-center p-16">
          <Image
            src="/brand/skh-monogram.png"
            alt=""
            width={1179}
            height={803}
            className="w-3/4 opacity-40"
          />
        </div>
        <span className="absolute left-6 top-6 text-[11px] font-extrabold uppercase tracking-widest text-honey-600">
          {category}
        </span>
      </div>
    );
  }

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-honey-50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images[active]} alt={name} className="h-full w-full object-cover" />
        <span className="absolute left-6 top-6 rounded-full bg-white/80 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-honey-600 backdrop-blur-sm">
          {category}
        </span>
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-3">
          {images.map((url, i) => (
            <button
              key={url}
              type="button"
              onClick={() => setActive(i)}
              className={`relative aspect-square w-20 overflow-hidden rounded-xl border-2 transition-colors ${
                i === active ? "border-honey-400" : "border-transparent hover:border-ink/15"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt={`${name} ${i + 1}`} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
