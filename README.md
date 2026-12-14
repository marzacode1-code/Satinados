# Satinados Kush House — Home (abrebocas)

Landing de una sola página construida en **Next.js (App Router) + Tailwind**, con scroll suave y efectos **parallax** (Lenis + GSAP ScrollTrigger). Esta entrega es el *abrebocas*: solo el home, sin catálogo, carrito ni pasarela de pagos.

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Lenis (smooth scroll) + GSAP ScrollTrigger (parallax, scrub, reveals)
- Desplegable en Vercel

## Requisitos
- Node.js 18.18+ (recomendado 20+)

## Instalación y desarrollo
```bash
npm install
npm run dev
```
Abre http://localhost:3000

## Build de producción
```bash
npm run build
npm run start
```

## Despliegue en Vercel
1. Sube el repo a GitHub (ya está inicializado).
2. En Vercel: *New Project* → importa el repo → *Deploy*. No requiere variables de entorno.

## Estructura
```
app/            Rutas y layout (App Router)
  layout.tsx    Fuentes, metadata y wrapper de smooth scroll
  page.tsx      Composición del home
  globals.css   Estilos base + patrón de panal + utilidades
components/      Secciones (Hero, About, ComingSoon, Footer...) y helpers de scroll
lib/gsap.ts     Registro único de GSAP + ScrollTrigger
public/brand/    Logos y mascota (PNG transparentes)
public/assets/   SVG de panal y goteo de miel
```

## Accesibilidad y rendimiento
- Respeta `prefers-reduced-motion` (desactiva parallax y animaciones).
- En móvil el parallax se reduce para cuidar la fluidez.
- Se animan solo `transform` y `opacity`.

---
Desarrollado por **@ARZAZ** — CEO [marzaslab.com](https://marzaslab.com)
