"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { InstagramIcon } from "./icons";
import { SITE } from "@/lib/site";

const links = [
  { label: "Sobre nosotros", id: "#nosotros" },
  { label: "Mandamientos", id: "#mandamientos" },
  { label: "FAQ", id: "#faq" },
  { label: "Contacto", id: "#contacto" },
];

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(id) as HTMLElement | null;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -70 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid || open
          ? "bg-white/90 shadow-[0_6px_24px_-12px_rgba(0,0,0,0.25)] backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <a
          href="#inicio"
          onClick={go("#inicio")}
          aria-label="Inicio — Satinados Kush House"
          className="group flex items-center gap-2.5"
        >
          <span className="flex items-center justify-center rounded-xl bg-honey-gradient px-3 py-2 shadow-[0_10px_24px_-8px_rgba(247,148,29,0.6)] transition-transform duration-300 group-hover:-translate-y-0.5">
            <Image
              src="/brand/bee-head.png"
              alt=""
              width={1179}
              height={841}
              className="h-8 w-auto"
              priority
            />
          </span>
          <span className="hidden font-display text-xl tracking-wide text-ink sm:block">
            SATINADOS<span className="text-honey-500"> KH</span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={l.id}
                onClick={go(l.id)}
                className="font-body text-sm font-semibold uppercase tracking-wide text-ink/80 transition-colors hover:text-honey-600"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-honey-400 hover:text-honey-600"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
          <Link href="/productos" className="btn-honey !px-5 !py-2.5 text-sm">
            Ir a la tienda →
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink lg:hidden"
            aria-label="Menú"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </nav>

      {/* Menú móvil */}
      {open && (
        <div className="border-t border-ink/10 bg-white lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-2">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={l.id}
                  onClick={go(l.id)}
                  className="block py-3 font-body text-sm font-semibold uppercase tracking-wide text-ink/80"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
