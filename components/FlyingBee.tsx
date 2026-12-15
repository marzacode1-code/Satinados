"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Abeja que vuela en zig-zag de arriba hacia abajo acompañando el scroll (solo desktop):
 *  - Hero (#inicio): a la DERECHA
 *  - La colmena (#colmena): baja en diagonal a la IZQUIERDA
 *  - Próximamente (#proximamente): vuelve en diagonal a la DERECHA
 * Es un elemento fijo (position: fixed) controlado por un timeline con scrub.
 */
export function FlyingBee() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const mm = gsap.matchMedia();
      // Solo en desktop: en móvil la abeja va en flujo dentro del hero.
      mm.add("(min-width: 768px)", () => {
        // Posiciones clave (left/top relativos al viewport porque es fixed)
        const HERO = { left: "80%", top: "42%", rotation: 8, scale: 1 };
        const COLMENA = { left: "7%", top: "54%", rotation: -12, scale: 0.5 };
        const PROX = { left: "85%", top: "58%", rotation: 12, scale: 0.72 };

        // Estado inicial (hero, derecha) + centrado por transform
        gsap.set(ref.current, { xPercent: -50, yPercent: -50, ...HERO });
        gsap.from(ref.current, { opacity: 0, duration: 1, ease: "power2.out" });

        // Tramo 1: Hero (derecha) -> La colmena (izquierda), termina cuando
        // #colmena queda centrado.
        gsap.fromTo(
          ref.current,
          { ...HERO },
          {
            ...COLMENA,
            ease: "power1.inOut",
            immediateRender: false,
            scrollTrigger: {
              trigger: "#inicio",
              start: "top top",
              endTrigger: "#colmena",
              end: "center center",
              scrub: 1,
            },
          }
        );

        // Tramo 2: La colmena (izquierda) -> Próximamente (derecha), termina
        // cuando #proximamente queda centrado.
        gsap.fromTo(
          ref.current,
          { ...COLMENA },
          {
            ...PROX,
            ease: "power1.inOut",
            immediateRender: false,
            scrollTrigger: {
              trigger: "#colmena",
              start: "center center",
              endTrigger: "#proximamente",
              end: "center center",
              scrub: 1,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-1/2 top-1/2 z-20 hidden w-[30vw] max-w-[420px] will-change-transform md:block"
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
