import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        canvas: "#F8FAFC",
        surface: "#FFFFFF",
        band: "#F1F5F9",
        ink: "#0F172A",
        muted: "#475569",
        border: "#E2E8F0",
        accent: {
          DEFAULT: "#1D4ED8",
          hover: "#1E40AF",
        },
        verified: {
          DEFAULT: "#059669",
          bg: "#ECFDF5",
          border: "#A7F3D0",
        },
      },
      boxShadow: {
        enterprise:
          "0 1px 3px rgba(15, 23, 42, 0.05), 0 8px 24px rgba(15, 23, 42, 0.03)",
        "enterprise-hover":
          "0 4px 12px rgba(15, 23, 42, 0.08), 0 16px 32px rgba(15, 23, 42, 0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
