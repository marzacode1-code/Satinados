"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Props = {
  children: React.ReactNode;
  /** Intensidad del parallax: + baja con el scroll, - sube. Rango sugerido -0.4..0.4 */
  speed?: number;
  className?: string;
  /** Desactiva el efecto en móvil (<768px). */
  disableOnMobile?: boolean;
};

/** Mueve el contenido en Y a distinta velocidad que el scroll para dar profundidad. */
export function Parallax({
  children,
  speed = 0.2,
  className,
  disableOnMobile = true,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const mm = gsap.matchMedia();
      const query = disableOnMobile ? "(min-width: 768px)" : "all";

      mm.add(query, () => {
        const shift = speed * 100;
        gsap.fromTo(
          ref.current,
          { yPercent: -shift },
          {
            yPercent: shift,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [speed] }
  );

  return (
    <div ref={ref} className={`will-change-transform ${className ?? ""}`}>
      {children}
    </div>
  );
}
