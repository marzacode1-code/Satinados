"use client";

import { Reveal } from "./Reveal";

const MANDAMIENTOS = [
  {
    t: "Conócete a ti mismo",
    d: "Antes de encender, reconoce tu tolerancia y tu momento. Tu mente manda — el cart solo acompaña.",
  },
  {
    t: "Respeta la dosis",
    d: "Más no siempre es mejor. La experiencia perfecta es la que disfrutas, no la que te tumba.",
  },
  {
    t: "Cuida tu ritual",
    d: "Usa dispositivos limpios y productos de calidad. El lujo está en el detalle.",
  },
  {
    t: "No conduzcas ni te arriesgues",
    d: "Tu vibra importa más que la velocidad. Si consumes, muévete con calma y planifica.",
  },
  {
    t: "Honra el entorno",
    d: "El humo es tuyo, el aire es de todos. Consume en lugares adecuados y sin incomodar.",
  },
  {
    t: "Comparte solo si ambos quieren",
    d: "La abeja no obliga. Ofrece, pero respeta el “no” con la misma elegancia.",
  },
  {
    t: "Protege a los menores",
    d: "Este ritual es solo para adultos. Mantén tus productos fuera de su alcance y de su vista.",
  },
  {
    t: "Sé discreto, sé elegante",
    d: "El estilo SKH es premium y reservado. No todo el mundo necesita saber que estás en modo satinado.",
  },
  {
    t: "Alimenta tu mente y tu cuerpo",
    d: "Hidrátate, come bien, realiza actividad física y descansa. El equilibrio es la verdadera high life.",
  },
  {
    t: "Deja tu huella positiva",
    d: "Lleva la experiencia con respeto y gratitud. Que cada sesión sume a tu historia, no reste.",
  },
];

export function Mandamientos() {
  return (
    <section
      id="mandamientos"
      className="relative overflow-hidden bg-ink py-24 text-white md:py-32"
    >
      {/* textura de panal + glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-honeycomb opacity-[0.05]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-honey-500/15 blur-[130px]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center">
          <Reveal>
            <span className="font-body text-sm font-extrabold uppercase tracking-[0.25em] text-honey-400">
              Mandamientos del autoconsumo
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl leading-none tracking-wide sm:text-6xl lg:text-7xl">
              LOS <span className="text-honey">10</span> MANDAMIENTOS SKH
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-4 max-w-xl font-body text-white/60">
              El resultado de nuestro estilo de vida.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {MANDAMIENTOS.map((m, i) => (
            <Reveal key={m.t} delay={(i % 2) * 0.08}>
              <div className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-honey-gradient font-display text-lg text-ink">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-body text-sm font-extrabold uppercase tracking-wide text-honey-400">
                    {m.t}
                  </h3>
                  <p className="mt-1.5 font-body text-[15px] leading-relaxed text-white/70">
                    {m.d}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-16 max-w-2xl text-center font-display text-2xl leading-tight tracking-wide text-honey sm:text-3xl">
            El lujo real es autocontrol.
            <br />
            Consume con arte, vive con conciencia.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
