"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Parallax } from "./Parallax";
import { HoneyDrip } from "./HoneyDrip";
import { HoneyFall } from "./HoneyFall";
import { ArrowDownIcon, InstagramIcon } from "./icons";
import { SITE } from "@/lib/site";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  // Reveal de entrada del bloque principal (al cargar, no por scroll)
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-word", { opacity: 0, y: 40, duration: 1 })
        .from(".hero-tag", { opacity: 0, y: 24, duration: 0.8 }, "-=0.5")
        .from(".hero-cta", { opacity: 0, y: 20, duration: 0.7, stagger: 0.12 }, "-=0.4");
    },
    { scope: root }
  );

  return (
    <section
      id="inicio"
      ref={root}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-white pt-24"
    >
      {/* textura de panal sutil, difuminada hacia el centro */}
      <div
        className="pointer-events-none absolute inset-0 bg-honeycomb opacity-[0.10]"
        style={{
          maskImage:
            "radial-gradient(120% 90% at 50% 20%, #000 10%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(120% 90% at 50% 20%, #000 10%, transparent 75%)",
        }}
        aria-hidden
      />

      {/* miel chorreando desde arriba */}
      <HoneyDrip />

      {/* gotas que caen hasta el fondo del frame con el scroll (solo en el Hero) */}
      <HoneyFall />

      {/* panales flotantes con parallax */}
      <Parallax speed={-0.18} className="absolute -left-10 top-40 w-40 opacity-80 md:w-56">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/honeycomb-cluster.svg" alt="" aria-hidden />
      </Parallax>
      <Parallax speed={0.22} className="absolute -right-8 bottom-10 w-44 opacity-70 md:w-64">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/honeycomb-cluster.svg" alt="" aria-hidden />
      </Parallax>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 md:grid-cols-2">
        {/* Columna texto */}
        <div className="order-2 text-center md:order-1 md:text-left">
          <h1 className="sr-only">Satinados Kush House</h1>
          <div className="hero-word mx-auto w-full max-w-xl md:mx-0">
            <Image
              src="/brand/wordmark.png"
              alt="Satinados Kush House"
              width={1179}
              height={418}
              className="h-auto w-full drop-shadow-[0_8px_18px_rgba(247,148,29,0.35)]"
              priority
            />
          </div>

          <p className="hero-tag mx-auto mt-6 max-w-md font-body text-lg font-semibold text-ink/70 md:mx-0 md:text-xl">
            Bienvenido a la colmena. Actitud, cultura y buena vibra —{" "}
            <span className="text-honey-600">parafernalia y línea CBD.</span>
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <a
              href="#nosotros"
              className="hero-cta btn-honey"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#nosotros")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Conoce la casa
              <ArrowDownIcon className="h-4 w-4" />
            </a>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta btn-ghost"
            >
              <InstagramIcon className="h-4 w-4" />
              Síguenos
            </a>
          </div>
        </div>

        {/* Desktop: espacio reservado — la abeja real es <FlyingBee/> (fija, vuela con el scroll) */}
        <div className="order-1 hidden md:block" aria-hidden />

        {/* Móvil: espacio superior reservado para la abeja voladora (fija),
            que ahora también hace el zig-zag en celular. */}
        <div className="order-1 h-[32vh] md:hidden" aria-hidden />
      </div>

      {/* indicador de scroll */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-bounce text-ink/50">
        <ArrowDownIcon className="h-6 w-6" />
      </div>
    </section>
  );
}
