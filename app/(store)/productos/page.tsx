import type { Metadata } from "next";
import { CatalogGrid } from "@/components/store/CatalogGrid";
import { getActiveProducts } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Productos",
  description:
    "Explora el catálogo de Satinados Kush House: pipas, bongs, grinders, papeles, vaporizadores y línea CBD. Envíos a toda Colombia.",
};

export const dynamic = "force-dynamic";

export default async function ProductosPage() {
  const products = await getActiveProducts();

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-14 sm:px-8">
      <p className="font-body text-sm font-extrabold uppercase tracking-[0.25em] text-honey-600">
        Catálogo
      </p>
      <h1 className="mt-3 max-w-2xl font-display text-5xl leading-[1.02] tracking-wide text-ink md:text-6xl">
        TODO PARA TU <span className="text-honey">RITUAL</span>
      </h1>
      <p className="mt-4 max-w-lg font-body text-lg font-medium leading-relaxed text-ink/85">
        Parafernalia y línea CBD, seleccionadas con criterio. Elige lo tuyo y te
        llega a casa. Productos para mayores de 18 años.
      </p>

      <div className="mt-12">
        {products.length > 0 ? (
          <CatalogGrid products={products} />
        ) : (
          <div className="rounded-3xl border border-ink/10 bg-honey-50 p-10 text-center">
            <p className="font-display text-2xl tracking-wide text-ink">
              Catálogo en camino 🐝
            </p>
            <p className="mt-2 font-body text-ink/80">
              Estamos cargando los productos. Vuelve pronto o síguenos para
              enterarte del lanzamiento.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
