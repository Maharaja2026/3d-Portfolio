/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: "#F3F1EC", 2: "#EAE7E0", 3: "#E1DDD4" },
        ink: { DEFAULT: "#111113", 2: "#2B2B2E", soft: "#1A1A1D" },
        muted: { DEFAULT: "#63605A", light: "#A3A09A" },
        accent: { DEFAULT: "#2D3BF5", soft: "#E3E5FF", bright: "#8A93FF" },
        line: { DEFAULT: "rgba(17,17,19,0.12)", strong: "rgba(17,17,19,0.22)", dark: "rgba(243,241,236,0.14)" },
      },
      fontFamily: {
        sans: ['"Geist"', "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ['"Geist Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        serif: ['"Instrument Serif"', "ui-serif", "Georgia", "serif"],
      },
      maxWidth: { page: "84rem" },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
