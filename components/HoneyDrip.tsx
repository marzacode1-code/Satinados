"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Banda de miel que "chorrea" desde el borde superior.
 * Al hacer scroll, las gotas se estiran (scaleY) atadas al progreso = sensación de goteo.
 */
export function HoneyDrip({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ref.current,
        { scaleY: 0.92 },
        {
          scaleY: 1.22,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "+=700",
            scrub: true,
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      className={`pointer-events-none absolute inset-x-0 top-0 z-20 origin-top will-change-transform ${className ?? ""}`}
      aria-hidden
    >
      {/* preserveAspectRatio none → se estira a todo el ancho */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/honey-drip.svg"
        alt=""
        className="h-[150px] w-full select-none md:h-[200px]"
      />
    </div>
  );
}
