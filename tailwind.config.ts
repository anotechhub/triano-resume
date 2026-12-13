import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // AnoTechHub identity (same palette as the INSTAT 2026 deck): cream paper, teal, navy, coral
        bg: "#f8f4e9",        // cream page background
        surface: "#fffdf8",   // paper: chips, cards
        primary: {
          DEFAULT: "#06666c", // teal-ink: links, accents (6:1 on cream)
          600: "#073747",     // deep: hover
          foreground: "#ffffff",
        },
        accent: {
          DEFAULT: "#087e85", // teal
          foreground: "#ffffff",
        },
        text: "#062d43",      // navy: primary text
        muted: {
          DEFAULT: "#3d5a64", // ink-2: secondary text
          foreground: "#3d5a64",
        },
        border: "#c9ddd8",    // line
        // Section and card tokens (names kept from the previous dark theme)
        dark: {
          DEFAULT: "#f8f4e9",
          lighter: "#eef7f3",
          card: "#fffdf8",
        },
        lime: {               // legacy name: now the teal accent
          DEFAULT: "#06666c",
          light: "#087e85",
          dark: "#073747",
        },
        cream: "#f8f4e9",
        mint: "#e3f3ec",
        navy: "#062d43",
        deep: "#073747",
        teal: "#087e85",
        coral: {
          DEFAULT: "#f16b4d",
          btn: "#bb4329",
        },
        ink: {
          DEFAULT: "#0b3446",
          2: "#3d5a64",
          3: "#4a6670",
        },
        line: "#c9ddd8",
        input: "#c9ddd8",
        ring: "#062d43",
        background: "#f8f4e9",
        foreground: "#062d43",
        secondary: {
          DEFAULT: "#fffdf8",
          foreground: "#062d43",
        },
        destructive: {
          DEFAULT: "#ef4444",
          foreground: "#ffffff",
        },
        popover: {
          DEFAULT: "#fffdf8",
          foreground: "#062d43",
        },
        card: {
          DEFAULT: "#fffdf8",
          foreground: "#062d43",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
