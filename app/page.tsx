import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ComingSoon } from "@/components/ComingSoon";
import { Footer } from "@/components/Footer";
import { FlyingBee } from "@/components/FlyingBee";

export default function Home() {
  return (
    <>
      <Navbar />
      {/* Abeja que vuela en zig-zag con el scroll (desktop) */}
      <FlyingBee />
      <main>
        <Hero />
        <AboutSection />
        <ComingSoon />
      </main>
      <Footer />
    </>
  );
}
