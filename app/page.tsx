import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SobreNosotros } from "@/components/SobreNosotros";
import { Mandamientos } from "@/components/Mandamientos";
import { FaqHome } from "@/components/FaqHome";
import { ContactoHome } from "@/components/ContactoHome";
import { Footer } from "@/components/Footer";
import { FlyingBee } from "@/components/FlyingBee";
import { StructuredData } from "@/components/StructuredData";

// El smooth scroll (Lenis) y el parallax viven SOLO en el home.
// La tienda (catálogo, checkout, panel) usa scroll normal.
export default function Home() {
  return (
    <SmoothScroll>
      <StructuredData />
      <Navbar />
      {/* Abeja que vuela en zig-zag con el scroll (desktop y móvil) */}
      <FlyingBee />
      <main>
        <Hero />
        <SobreNosotros />
        <Mandamientos />
        <FaqHome />
        <ContactoHome />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
