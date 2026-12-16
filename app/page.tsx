import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ComingSoon } from "@/components/ComingSoon";
import { Footer } from "@/components/Footer";
import { FlyingBee } from "@/components/FlyingBee";

// El smooth scroll (Lenis) y el parallax viven SOLO en el home.
// El resto de páginas (catálogo, checkout, panel) usan scroll normal.
export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      {/* Abeja que vuela en zig-zag con el scroll (desktop) */}
      <FlyingBee />
      <main>
        <Hero />
        <AboutSection />
        <ComingSoon />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
