import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    screens: { xs: "360px", sm: "640px", md: "768px", lg: "1024px", xl: "1280px", "2xl": "1536px" },
    extend: {
      colors: {
        preto: "#080808",
        preto2: "#101010",
        grafite: "#1C1C1C",
        metal: "#353535",
        branco: "#FFFFFF",
        branco2: "#E5E5E5",
        laranja: "#FF7900",
        linha: "#242424",
        texto2: "#A8A8A8",
      },
      fontFamily: {
        display: ['"Barlow Condensed"', "Impact", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      maxWidth: { tela: "1440px" },
      boxShadow: {
        brilho: "0 0 40px #FF790033, inset 0 0 30px #FF79000D",
        card: "0 12px 28px #00000099",
      },
    },
  },
  plugins: [],
} satisfies Config;
