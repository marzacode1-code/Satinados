"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Pos = { left: string; top: string; rotation: number; scale: number };

/**
 * Abeja que vuela en zig-zag de arriba hacia abajo acompañando el scroll
 * (desktop y móvil). Recorre TODO el home con un único timeline + scrub,
 * terminando centrada en la última sección (#contacto) para que el recorrido
 * sea progresivo y continuo. Es un elemento fijo (position: fixed).
 */
export function FlyingBee() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // 4 puntos: derecha → izquierda → derecha → izquierda, repartidos por
      // todo el scroll del home (ahora más largo: nosotros, mandamientos, faq,
      // contacto).
      const build = (start: Pos, p1: Pos, p2: Pos, end: Pos) => {
        gsap.set(ref.current, { xPercent: -50, yPercent: -50, ...start });
        gsap.from(ref.current, { opacity: 0, duration: 1, ease: "power2.out" });

        const tl = gsap.timeline({
          defaults: { ease: "power1.inOut" },
          scrollTrigger: {
            trigger: "#inicio",
            start: "top top",
            // Final exacto: scroll donde #contacto queda centrado en pantalla.
            end: () => {
              const el = document.querySelector("#contacto");
              if (!el) return "+=3000";
              const r = el.getBoundingClientRect();
              return (
                r.top + window.scrollY + r.height / 2 - window.innerHeight / 2
              );
            },
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });

        tl.to(ref.current, { ...p1, duration: 1 })
          .to(ref.current, { ...p2, duration: 1 })
          .to(ref.current, { ...end, duration: 1 });
      };

      const mm = gsap.matchMedia();

      // Desktop: recorrido amplio de borde a borde.
      mm.add("(min-width: 768px)", () => {
        build(
          { left: "82%", top: "42%", rotation: 8, scale: 0.95 },
          { left: "6%", top: "52%", rotation: -12, scale: 0.5 },
          { left: "92%", top: "54%", rotation: 12, scale: 0.58 },
          { left: "9%", top: "54%", rotation: -10, scale: 0.56 }
        );
      });

      // Móvil: misma mecánica, abeja más pequeña y pegada a los bordes para
      // esquivar los textos centrados.
      mm.add("(max-width: 767px)", () => {
        build(
          { left: "58%", top: "18%", rotation: 6, scale: 0.9 },
          { left: "16%", top: "34%", rotation: -10, scale: 0.5 },
          { left: "84%", top: "50%", rotation: 10, scale: 0.56 },
          { left: "17%", top: "60%", rotation: -8, scale: 0.52 }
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
