"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Pos = { left: string; top: string; rotation: number; scale: number };

/**
 * Abeja que vuela en zig-zag de arriba hacia abajo acompañando el scroll
 * (desktop y móvil):
 *  - Hero (#inicio): a la DERECHA
 *  - La colmena (#colmena): baja en diagonal a la IZQUIERDA
 *  - Próximamente (#proximamente): vuelve en diagonal a la DERECHA
 * Es un elemento fijo (position: fixed) con UN solo timeline con scrub, para
 * que el recorrido sea continuo y progresivo por todo el scroll.
 */
export function FlyingBee() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const build = (hero: Pos, colmena: Pos, prox: Pos) => {
        gsap.set(ref.current, { xPercent: -50, yPercent: -50, ...hero });
        gsap.from(ref.current, { opacity: 0, duration: 1, ease: "power2.out" });

        const tl = gsap.timeline({
          defaults: { ease: "power1.inOut" },
          scrollTrigger: {
            trigger: "#inicio",
            start: "top top",
            // Final exacto: scroll donde #proximamente queda centrado, para
            // repartir el recorrido por TODO el scroll (progresivo, sin apuros).
            end: () => {
              const el = document.querySelector("#proximamente");
              if (!el) return "+=2000";
              const r = el.getBoundingClientRect();
              return (
                r.top + window.scrollY + r.height / 2 - window.innerHeight / 2
              );
            },
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });

        tl.to(ref.current, { ...colmena, duration: 1.05 }).to(ref.current, {
          ...prox,
          duration: 1,
        });
      };

      const mm = gsap.matchMedia();

      // Desktop: recorrido amplio de borde a borde.
      mm.add("(min-width: 768px)", () => {
        build(
          { left: "80%", top: "42%", rotation: 8, scale: 1 },
          { left: "7%", top: "54%", rotation: -12, scale: 0.5 },
          { left: "85%", top: "58%", rotation: 12, scale: 0.72 }
        );
      });

      // Móvil: misma mecánica pero abeja más pequeña y pegada a los bordes,
      // con posiciones verticales que esquivan los textos centrados.
      mm.add("(max-width: 767px)", () => {
        build(
          { left: "58%", top: "19%", rotation: 6, scale: 0.9 },
          { left: "15%", top: "31%", rotation: -10, scale: 0.52 },
          { left: "84%", top: "62%", rotation: 10, scale: 0.6 }
        );
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-1/2 top-1/2 z-20 block w-[52vw] max-w-[420px] will-change-transform md:w-[30vw]"
      aria-hidden
    >
      <div className="absolute left-1/2 top-1/2 -z-10 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-honey-300/60 blur-3xl" />
      <Image
        src="/brand/bee-mascot.png"
        alt=""
        width={1179}
        height={1387}
        className="h-auto w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
        priority
      />
    </div>
  );
}
