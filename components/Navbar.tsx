"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { InstagramIcon } from "./icons";

const links = [
  { label: "Inicio", id: "#inicio" },
  { label: "La colmena", id: "#colmena" },
  { label: "Próximamente", id: "#proximamente" },
];

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.querySelector(id) as HTMLElement | null;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -70 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-white/90 shadow-[0_6px_24px_-12px_rgba(0,0,0,0.25)] backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <a href="#inicio" onClick={go("#inicio")} className="flex items-center gap-2">
          <Image
            src="/brand/bee-head.png"
            alt="Satinados Kush House"
            width={1179}
            height={841}
            className="h-11 w-auto"
            priority
          />
          <span className="hidden font-display text-xl tracking-wide text-ink sm:block">
            SATINADOS<span className="text-honey-500"> KH</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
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

        <a
          href="https://www.instagram.com/skh.oficialhouse/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-honey !px-5 !py-2 text-sm"
        >
          <InstagramIcon className="h-4 w-4" />
          Síguenos
        </a>
      </nav>
    </header>
  );
}
