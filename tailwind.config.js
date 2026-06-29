/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep navy - primary dark background / header / footer
        navy: {
          950: "#030E1A",
          900: "#0A1628",
          800: "#0E2040",
          700: "#132960",
          600: "#1A3880",
          500: "#1D4ED8",
        },
        // Academic gold - the signature accent
        gold: {
          700: "#92680A",
          600: "#B8860B",
          500: "#D4A017",
          400: "#E8B830",
          300: "#F5D060",
          200: "#FBE89A",
          100: "#FEF7D9",
        },
        // Teal - secondary tech accent
        tech: {
          600: "#0891B2",
          500: "#06B6D4",
          400: "#22D3EE",
          300: "#67E8F9",
        },
        // Warm neutrals
        warm: {
          50: "#FAFAF8",
          100: "#F5F3EE",
          200: "#E8E5DC",
          300: "#D4D0C4",
          800: "#3D3A32",
          900: "#1E1C16",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(2.5rem, 5vw, 4.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1.15", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(1.75rem, 3vw, 2.75rem)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "display-sm": ["clamp(1.5rem, 2.5vw, 2.25rem)", { lineHeight: "1.25" }],
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-right": "slideRight 0.5s ease-out forwards",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "typing": "typing 2s steps(30, end), blink 0.5s step-end infinite alternate",
        "float": "float 6s ease-in-out infinite",
        "network-pulse": "networkPulse 2s ease-in-out infinite",
        "orbit": "orbit 8s linear infinite",
        "ticker-scroll": "tickerScroll 30s linear infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideRight: {
          from: { opacity: "0", transform: "translateX(-24px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        networkPulse: {
          "0%, 100%": { opacity: "0.4", r: "4" },
          "50%": { opacity: "1", r: "6" },
        },
        orbit: {
          from: { transform: "rotate(0deg) translateX(60px) rotate(0deg)" },
          to: { transform: "rotate(360deg) translateX(60px) rotate(-360deg)" },
        },
        tickerScroll: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "dots-pattern": "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
        "grid-pattern": "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
      },
      backgroundSize: {
        "dots-sm": "24px 24px",
        "dots-md": "40px 40px",
        "grid-sm": "24px 24px",
        "grid-md": "40px 40px",
      },
      transitionDuration: {
        400: "400ms",
      },
      boxShadow: {
        "glow-gold": "0 0 20px rgba(212, 160, 23, 0.3)",
        "glow-teal": "0 0 20px rgba(34, 211, 238, 0.3)",
        "card-hover": "0 20px 60px rgba(10, 22, 40, 0.15)",
        "nav": "0 4px 24px rgba(10, 22, 40, 0.3)",
      },
      borderRadius: {
        "2.5xl": "1.25rem",
      },
    },
  },
  plugins: [],
};
