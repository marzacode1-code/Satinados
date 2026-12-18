import { StoreNav } from "@/components/store/StoreNav";
import { StoreFooter } from "@/components/store/StoreFooter";
import { AgeGate } from "@/components/store/AgeGate";

/**
 * Layout de la tienda (catálogo, carrito, checkout, info).
 * Scroll NORMAL — el smooth scroll y el parallax viven solo en el home.
 * Mantiene el mismo estilo visual del home con un fondo de panal de abeja
 * (textura + paneles), pero SIN parallax: es decorativo y fijo.
 */
export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col bg-white">
      {/* Fondo de panal (mismo estilo del home, estático, sin parallax) */}
      <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-honeycomb opacity-[0.05]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/honeycomb-cluster.svg"
          alt=""
          className="absolute -left-10 top-24 w-44 opacity-20 md:w-60"
          aria-hidden
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/honeycomb-cluster.svg"
          alt=""
          className="absolute -right-12 top-1/2 w-48 opacity-[0.15] md:w-64"
          aria-hidden
        />
      </div>

      <AgeGate />
      <StoreNav />
      <main className="flex-1">{children}</main>
      <StoreFooter />
    </div>
  );
}
