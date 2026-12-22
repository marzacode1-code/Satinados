"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Gotas de miel que CAEN SOLAS (en bucle), cada una a distinta velocidad.
 * No dependen del scroll: la animación es autónoma y vive solo dentro del
 * frame del Hero. (El movimiento por scroll es la abeja, aparte.)
 */

type Drop = {
  left: string; // posición horizontal
  size: number; // ancho de la gota (px)
  top: number; // dónde arranca (px, bajo la banda)
  dist: number; // fracción del alto del frame que recorre (0–1)
  dur: number; // duración de la caída en s (menor = más rápida)
  delay: number; // desfase inicial para que no caigan a la vez
  gap: number; // pausa entre una caída y la siguiente
};

const DROPS: Drop[] = [
  { left: "9%", size: 20, top: 92, dist: 0.84, dur: 3.2, delay: 0.0, gap: 0.7 },
  { left: "21%", size: 13, top: 118, dist: 0.9, dur: 2.3, delay: 0.5, gap: 0.5 },
  { left: "34%", size: 24, top: 82, dist: 0.8, dur: 3.9, delay: 1.1, gap: 0.9 },
  { left: "47%", size: 15, top: 128, dist: 0.88, dur: 2.7, delay: 0.3, gap: 0.6 },
  { left: "61%", size: 22, top: 98, dist: 0.82, dur: 3.5, delay: 0.9, gap: 0.8 },
  { left: "74%", size: 14, top: 124, dist: 0.92, dur: 2.1, delay: 1.5, gap: 0.4 },
  { left: "88%", size: 19, top: 90, dist: 0.85, dur: 3.0, delay: 0.7, gap: 0.7 },
];

export function HoneyFall({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !wrap.current) return;
      const el = wrap.current;
      const frame = (el.closest("section") as HTMLElement | null) ?? el;
      const drops = gsap.utils.toArray<HTMLElement>(".honey-drop", el);

      drops.forEach((drop) => {
        const top = parseFloat(drop.dataset.top || "100");
        const size = parseFloat(drop.dataset.size || "20");
        const dist = parseFloat(drop.dataset.dist || "0.85");
        const dur = parseFloat(drop.dataset.dur || "3");
        const delay = parseFloat(drop.dataset.delay || "0");
        const gap = parseFloat(drop.dataset.gap || "0.6");

        const fall = () => (frame.offsetHeight - top - size * 1.4) * dist;

        // Cae sola, en bucle, con aceleración (gravedad) y se absorbe al final.
        gsap.fromTo(
          drop,
          { y: 0, opacity: 0, scaleY: 0.8 },
          {
            keyframes: {
              y: [0, fall() * 0.22, fall()],
              opacity: [0, 1, 1, 0],
              scaleY: [0.8, 1.12, 1.3],
              easeEach: "none",
            },
            duration: dur,
            delay,
            repeat: -1,
            repeatDelay: gap,
            ease: "none",
          }
        );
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
          data-top={d.top}
          data-size={d.size}
          data-dist={d.dist}
          data-dur={d.dur}
          data-delay={d.delay}
          data-gap={d.gap}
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
