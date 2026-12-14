"use client";

import { Reveal } from "./Reveal";
import { Parallax } from "./Parallax";

const pillars = [
  {
    title: "Cultura",
    text: "Una marca con identidad propia, nacida de la calle y la comunidad.",
  },
  {
    title: "Comunidad",
    text: "La colmena somos todos. Aquí se junta la gente que vibra igual.",
  },
  {
    title: "Calidad",
    text: "Selección con criterio y atención al detalle, de principio a fin.",
  },
];

export function AboutSection() {
  return (
    <section
      id="colmena"
      className="relative overflow-hidden bg-white py-28 md:py-36"
    >
      {/* panal decorativo con parallax */}
      <Parallax
        speed={-0.25}
        className="absolute right-[-60px] top-10 w-48 opacity-30 md:w-72"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/honeycomb-cluster.svg" alt="" aria-hidden />
      </Parallax>

      <div className="mx-auto max-w-5xl px-5 text-center">
        <Reveal>
          <span className="font-body text-sm font-extrabold uppercase tracking-[0.25em] text-honey-600">
            La colmena
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-wide text-ink sm:text-6xl">
            BIENVENIDO A <span className="text-honey">SATINADOS</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-2xl font-body text-lg text-ink/70">
            Satinados Kush House es más que una tienda: es una colmena con
            identidad, hecha para la gente que vive la cultura. Estamos
            preparando la miel —muy pronto abrimos.
          </p>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 px-5 sm:grid-cols-3">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.12}>
            <div className="group relative h-full overflow-hidden rounded-3xl border-2 border-ink/5 bg-honey-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-honey-400 hover:shadow-[0_20px_40px_-20px_rgba(247,148,29,0.6)]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-honey-gradient font-display text-xl text-ink shadow">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-display text-2xl tracking-wide text-ink">
                {p.title}
              </h3>
              <p className="mt-2 font-body text-ink/65">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
