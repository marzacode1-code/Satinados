import { StoreNav } from "@/components/store/StoreNav";
import { StoreFooter } from "@/components/store/StoreFooter";
import { AgeGate } from "@/components/store/AgeGate";

/**
 * Layout de la tienda (catálogo, carrito, checkout, info).
 * Scroll NORMAL — el smooth scroll y el parallax viven solo en el home.
 */
export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <AgeGate />
      <StoreNav />
      <main className="flex-1">{children}</main>
      <StoreFooter />
    </div>
  );
}
