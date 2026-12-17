import Link from "next/link";
import Image from "next/image";
import {
  formatCOP,
  effectivePrice,
  hasDiscount,
  type Product,
} from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const discounted = hasDiscount(product);
  const soldOut = product.stock != null && product.stock <= 0;
  return (
    <Link
      href={`/productos/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-honey-400 hover:shadow-[0_18px_40px_-20px_rgba(247,148,29,0.5)]"
    >
      {/* Visual: foto si existe, si no el monograma de marca */}
      <div className="relative aspect-square overflow-hidden bg-honey-50">
        {product.images && product.images.length > 0 ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.images[0]}
            alt={product.name}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center p-10">
            <Image
              src="/brand/skh-monogram.png"
              alt=""
              width={1179}
              height={803}
              className="w-3/5 opacity-30 transition-transform duration-500 group-hover:scale-110"
            />
          </div>
        )}
        <span className="absolute left-4 top-4 text-[11px] font-extrabold uppercase tracking-widest text-honey-600">
          {product.category}
        </span>
        {soldOut ? (
          <span className="absolute right-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-xs font-medium text-honey-400">
            Agotado
          </span>
        ) : (
          discounted && (
            <span className="absolute right-4 top-4 rounded-full bg-honey-gradient px-3 py-1 text-xs font-extrabold text-ink">
              −{product.discount}%
            </span>
          )
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl tracking-wide text-ink">
          {product.name}
        </h3>
        <p className="mt-1.5 flex-1 font-body text-sm leading-relaxed text-ink/55">
          {product.tagline}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="flex items-baseline gap-1.5 text-sm font-extrabold text-ink">
            {discounted ? (
              <>
                {formatCOP(effectivePrice(product))}
                <span className="text-xs font-normal text-ink/40 line-through">
                  {formatCOP(product.price)}
                </span>
              </>
            ) : (
              formatCOP(product.price)
            )}
          </span>
          <span className="text-sm font-bold text-honey-600 transition-colors group-hover:text-ink">
            Ver más →
          </span>
        </div>
      </div>
    </Link>
  );
}
