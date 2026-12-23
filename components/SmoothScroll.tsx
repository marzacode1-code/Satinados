"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Envuelve la app con smooth scroll (Lenis) y sincroniza su RAF con GSAP ScrollTrigger,
 * para que parallax y scrubs no se desincronicen. Lenis respeta prefers-reduced-motion.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenis = useLenis();

  // El home debe abrir SIEMPRE pegado arriba del todo. En móvil, el navegador
  // a veces restaura una posición de scroll y la miel del tope queda oculta
  // hasta que el usuario sube. Desactivamos la restauración y forzamos el tope.
  useEffect(() => {
    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    if (!lenis) return;

    // Asegurar inicio en el tope (tras montar Lenis y en el primer frame).
    if (!window.location.hash) {
      lenis.scrollTo(0, { immediate: true, force: true });
      requestAnimationFrame(() =>
        lenis.scrollTo(0, { immediate: true, force: true })
      );
    }

    lenis.on("scroll", ScrollTrigger.update);
    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    // Recalcular posiciones de ScrollTrigger una vez todo está montado
    // (importante en móvil para que el tope quede bien medido).
    ScrollTrigger.refresh();
    return () => {
      gsap.ticker.remove(update);
    };
  }, [lenis]);

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
      }}
    >
      {children}
    </ReactLenis>
  );
}
