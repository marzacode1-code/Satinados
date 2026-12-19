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
    <div className="relative min-h-screen bg-white">
      {/* Fondo de panal: mismo estilo visual del home, estático (sin parallax).
          z-0 para que quede por encima del blanco pero por debajo del contenido. */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
        {/* textura de panal, igual que el hero del home */}
        <div className="absolute inset-0 bg-honeycomb opacity-[0.14]" />
        {/* paneles (mismos clusters del home) en las zonas con espacio libre */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/honeycomb-cluster.svg"
          alt=""
          className="absolute right-0 top-28 w-64 opacity-80 md:w-96"
          aria-hidden
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/honeycomb-cluster.svg"
          alt=""
          className="absolute -left-16 top-[55%] w-44 opacity-70 md:w-64"
          aria-hidden
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/honeycomb-cluster.svg"
          alt=""
          className="absolute -right-10 bottom-16 w-48 opacity-60 md:w-64"
          aria-hidden
        />
      </div>

      {/* Contenido por encima del fondo */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <AgeGate />
        <StoreNav />
        <main className="flex-1">{children}</main>
        <StoreFooter />
      </div>
    </div>
  );
}
