import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/store/ProductGallery";
import { AddToCart } from "@/components/store/AddToCart";
import { ProductCard } from "@/components/store/ProductCard";
import { formatCOP, effectivePrice, hasDiscount } from "@/lib/products";
import { getProductBySlug, getRelated } from "@/lib/queries";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);
  if (!product) return { title: "Producto no encontrado" };
  const img = product.images?.[0];
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/productos/${product.slug}` },
    openGraph: {
      type: "website",
      title: product.name,
      description: product.description,
      url: `${SITE.baseUrl}/productos/${product.slug}`,
      ...(img ? { images: [img] } : {}),
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const related = await getRelated(product.category, product.slug);

  const price = effectivePrice(product);
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: product.category,
    ...(product.images?.length ? { image: product.images } : {}),
    brand: { "@type": "Brand", name: "Satinados Kush House" },
    ...(typeof price === "number" && price > 0
      ? {
          offers: {
            "@type": "Offer",
            price,
            priceCurrency: "COP",
            availability:
              product.stock === 0
                ? "https://schema.org/OutOfStock"
                : "https://schema.org/InStock",
            url: `${SITE.baseUrl}/productos/${product.slug}`,
          },
        }
      : {}),
  };

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-10 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
      />
      <Link
        href="/productos"
        className="font-body text-sm font-semibold text-ink/80 hover:text-honey-600"
      >
        ← Volver a productos
      </Link>

      <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
        <ProductGallery
          images={product.images ?? []}
          category={product.category}
          name={product.name}
        />

        <div className="flex flex-col">
          <p className="font-body text-sm font-extrabold uppercase tracking-[0.2em] text-honey-600">
            {product.pillar}
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight tracking-wide text-ink md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-3 font-body text-lg text-ink/80">{product.tagline}</p>

          <p className="mt-6 font-body text-[15px] leading-relaxed text-ink/90">
            {product.description}
          </p>

          {product.contains.length > 0 && (
            <div className="mt-7">
              <h2 className="font-body text-xs font-extrabold uppercase tracking-[0.2em] text-ink/70">
                Material / características
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.contains.map((c) => (
                  <span
                    key={c}
                    className="rounded-full bg-honey-50 px-3.5 py-1.5 font-body text-sm text-ink/80"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-baseline gap-3">
            {hasDiscount(product) ? (
              <>
                <span className="font-display text-3xl tracking-wide text-ink">
                  {formatCOP(effectivePrice(product))}
                </span>
                <span className="text-lg text-ink/60 line-through">
                  {formatCOP(product.price)}
                </span>
                <span className="rounded-full bg-honey-gradient px-2.5 py-0.5 text-sm font-extrabold text-ink">
                  −{product.discount}%
                </span>
              </>
            ) : (
              <span className="font-display text-3xl tracking-wide text-ink">
                {formatCOP(product.price)}
              </span>
            )}
          </div>

          <div className="mt-6">
            <AddToCart product={product} />
          </div>

          <p className="mt-5 font-body text-xs text-ink/70">
            Producto para mayores de 18 años. Consumo responsable.
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="font-display text-3xl tracking-wide text-ink">
            También te puede gustar
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
