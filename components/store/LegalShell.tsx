export function LegalShell({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-3xl px-5 pb-24 pt-14 sm:px-8">
      <h1 className="font-display text-4xl tracking-wide text-ink md:text-5xl">
        {title}
      </h1>
      <p className="mt-2 font-body text-sm text-ink/65">
        Última actualización: {updated}
      </p>
      <div className="legal mt-10 space-y-6 font-body text-[15px] leading-relaxed text-ink/90">
        {children}
      </div>
    </section>
  );
}
