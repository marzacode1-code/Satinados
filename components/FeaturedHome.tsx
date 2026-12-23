import Link from "next/link";
import { Reveal } from "./Reveal";
import { ProductCard } from "./store/ProductCard";
import type { Product } from "@/lib/products";

/**
 * Sección de productos destacados en el home.
 * Muestra los productos marcados como "destacado" en el panel admin.
 * Si no hay ninguno marcado, la sección no se renderiza.
 */
export function FeaturedHome({ products }: { products: Product[] }) {
  if (!products || products.length === 0) return null;
  // Máximo 8 destacados en el home; el resto se ve en la tienda.
  const items = products.slice(0, 8);

  return (
    <section
      id="destacados"
      className="relative overflow-hidden bg-honey-50 py-24 md:py-32"
    >
      {/* textura de panal suave */}
      <div
        className="pointer-events-none absolute inset-0 bg-honeycomb opacity-[0.05]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <Reveal>
            <span className="font-body text-sm font-extrabold uppercase tracking-[0.25em] text-honey-600">
              Lo más satinado
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl leading-none tracking-wide text-ink sm:text-6xl lg:text-7xl">
              PRODUCTOS <span className="text-honey">DESTACADOS</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-4 max-w-xl font-body text-ink/70">
              Una selección de lo mejor de nuestra tienda.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Reveal>

        <div className="mt-14 text-center">
          <Reveal>
            <Link
              href="/productos"
              className="inline-flex items-center gap-2 rounded-full bg-honey-gradient px-8 py-4 font-display text-lg tracking-wide text-ink transition-transform hover:scale-105"
            >
              Ver toda la tienda →
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
