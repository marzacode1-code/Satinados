"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { Parallax } from "./Parallax";
import { InstagramIcon, WhatsappIcon } from "./icons";
import { SITE, waLink } from "@/lib/site";

export function ComingSoon() {
  return (
    <section
      id="proximamente"
      className="relative overflow-hidden bg-ink py-28 text-white md:py-40"
    >
      {/* textura de panal sobre el negro */}
      <div
        className="pointer-events-none absolute inset-0 bg-honeycomb opacity-[0.06]"
        aria-hidden
      />
      {/* glow de miel */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-honey-500/20 blur-[120px]"
        aria-hidden
      />

      <Parallax speed={0.3} className="absolute -left-10 bottom-0 w-40 opacity-25 md:w-64">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/honeycomb-cluster.svg" alt="" aria-hidden />
      </Parallax>

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center">
        <Reveal>
          <Image
            src="/brand/skh-monogram.png"
            alt="SKH"
            width={1179}
            height={803}
            className="mx-auto mb-8 h-20 w-auto md:h-28"
          />
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-[2.4rem] leading-none tracking-wide sm:text-7xl lg:text-8xl">
            <span className="text-honey">YA ABRIMOS</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-xl font-body text-lg text-white/70">
            La tienda online ya está aquí. Parafernalia y línea CBD, con envíos
            a toda Colombia. Entra y encuentra lo tuyo.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col items-center gap-6">
            <Link href="/productos" className="btn-honey text-base">
              Ver productos →
            </Link>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 px-6 py-2.5 font-body text-sm font-extrabold uppercase tracking-wide text-white transition-all duration-300 hover:border-honey-400 hover:text-honey-400"
              >
                <InstagramIcon className="h-4 w-4" />
                Instagram
              </a>
              <a
                href={waLink("¡Hola Satinados! Quiero más información.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 px-6 py-2.5 font-body text-sm font-extrabold uppercase tracking-wide text-white transition-all duration-300 hover:border-honey-400 hover:text-honey-400"
              >
                <WhatsappIcon className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
