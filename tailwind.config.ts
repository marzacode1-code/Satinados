import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        honey: {
          50: "#FFF9E6",
          100: "#FFEFBF",
          200: "#FFE08A",
          300: "#FFD24D",
          400: "#FDB813", // amarillo marca
          500: "#F7941D", // naranja miel
          600: "#E07B0E",
          700: "#B86009",
        },
        ink: "#0E0E0E",
        coal: "#1A1A1A",
        cream: "#FDEBD0", // "kush house"
        sting: "#E8322B", // rojo acento
        // --- Tokens del panel de administración (tema miel/negro) ---
        bosque: "#0E0E0E", // texto/acciones principales (negro marca)
        marfil: "#FBF8F0", // fondo cálido / texto sobre negro
        salvia: "#E07B0E", // acento, enlaces, foco (miel oscuro)
        linea: "#ECE7DA", // bordes
        bruma: "#FFEFBF", // chips suaves (miel claro)
        arena: "#F7941D", // avisos / info (naranja miel)
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        serif: ["var(--font-display)", "Georgia", "serif"],
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
      },
      backgroundImage: {
        "honey-gradient":
          "linear-gradient(180deg, #FDB813 0%, #F7941D 100%)",
        "honey-shimmer":
          "linear-gradient(100deg, #FDB813 0%, #FFD24D 25%, #F7941D 50%, #FFD24D 75%, #FDB813 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
