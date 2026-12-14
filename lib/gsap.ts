"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Registrar plugins una sola vez (guardado para evitar doble registro en HMR)
if (typeof window !== "undefined" && !(window as unknown as { __gsapReg?: boolean }).__gsapReg) {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  (window as unknown as { __gsapReg?: boolean }).__gsapReg = true;
}

export { gsap, ScrollTrigger, useGSAP };

/** True si el usuario pidió reducir el movimiento. Úsalo para saltar animaciones. */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
