"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Gotas de miel que se desprenden de la banda superior y CAEN hasta el
 * fondo del frame del Hero, atadas al progreso del scroll (parallax).
 * El efecto vive solo dentro de esta sección: el wrapper es inset-0 del
 * Hero y el ScrollTrigger empieza/termina con el propio frame.
 */

type Drop = {
  left: string; // posición horizontal
  size: number; // ancho de la gota (px)
  top: number; // dónde arranca (px, bajo la banda)
  factor: number; // qué tanto cae (1 = hasta el fondo)
  at: number; // leve desfase en la línea de tiempo (0–0.12)
};

const DROPS: Drop[] = [
  { left: "9%", size: 20, top: 120, factor: 0.96, at: 0.0 },
  { left: "21%", size: 13, top: 150, factor: 1.04, at: 0.06 },
  { left: "34%", size: 24, top: 108, factor: 0.9, at: 0.02 },
  { left: "47%", size: 15, top: 140, factor: 1.0, at: 0.1 },
  { left: "61%", size: 22, top: 124, factor: 0.93, at: 0.03 },
  { left: "74%", size: 14, top: 150, factor: 1.07, at: 0.08 },
  { left: "88%", size: 19, top: 116, factor: 0.98, at: 0.0 },
];

export function HoneyFall({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !wrap.current) return;
      const el = wrap.current;
      const drops = gsap.utils.toArray<HTMLElement>(".honey-drop", el);

      drops.forEach((drop) => {
        const factor = parseFloat(drop.dataset.factor || "1");
        const top = parseFloat(drop.dataset.top || "120");
        const size = parseFloat(drop.dataset.size || "20");
        const at = parseFloat(drop.dataset.at || "0");

        gsap
          .timeline({
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          // aparece justo al salir de la banda
          .fromTo(
            drop,
            { y: 0, opacity: 0, scaleY: 0.8 },
            { opacity: 1, duration: 0.12, ease: "none" }
          )
          // cae hasta el fondo del frame, estirándose un poco
          .to(
            drop,
            {
              y: () => (el.offsetHeight - top - size * 1.4) * factor,
              scaleY: 1.2,
              ease: "none",
              duration: 1,
            },
            at
          )
          // se desvanece al llegar abajo
          .to(drop, { opacity: 0, duration: 0.16, ease: "none" }, 0.84);
      });
    },
    { scope: wrap }
  );

  return (
    <div
      ref={wrap}
      className={`pointer-events-none absolute inset-0 z-[5] overflow-hidden ${className ?? ""}`}
      aria-hidden
    >
      {DROPS.map((d, i) => (
        <div
          key={i}
          className="honey-drop absolute will-change-transform"
          data-factor={d.factor}
          data-top={d.top}
          data-size={d.size}
          data-at={d.at}
          style={{ left: d.left, top: d.top, width: d.size }}
        >
          <svg
            viewBox="0 0 24 34"
            width={d.size}
            height={d.size * 1.4}
            className="block drop-shadow-[0_3px_5px_rgba(247,148,29,0.35)]"
          >
            <defs>
              <linearGradient id={`hf-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFD35A" />
                <stop offset="55%" stopColor="#FDB813" />
                <stop offset="100%" stopColor="#F7941D" />
              </linearGradient>
            </defs>
            <path
              d="M12 1 C12 1 22 17 22 23 A10 10 0 1 1 2 23 C2 17 12 1 12 1 Z"
              fill={`url(#hf-${i})`}
            />
            <ellipse cx="8.5" cy="22" rx="2.6" ry="4" fill="#FFF2CC" opacity="0.65" />
          </svg>
        </div>
      ))}
    </div>
  );
}
