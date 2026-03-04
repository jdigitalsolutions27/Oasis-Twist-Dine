import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#06070a",
        foreground: "#f7f1e4",
        card: "#111519",
        border: "#3e3428",
        muted: "#baa98f",
        accent: {
          DEFAULT: "#d7b26d",
          soft: "#f3dfb2",
          sand: "#8b6941"
        }
      },
      fontFamily: {
        serif: ["var(--font-serif)"],
        sans: ["var(--font-sans)"]
      },
      boxShadow: {
        glow: "0 30px 90px rgba(215, 178, 109, 0.24)"
      },
      backgroundImage: {
        radial:
          "radial-gradient(circle at top, rgba(215,178,109,0.22), transparent 55%)"
      },
      animation: {
        float: "float 8s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
