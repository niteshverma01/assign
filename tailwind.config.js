/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "var(--color-obsidian)",
        carbon: "var(--color-carbon)",
        graphite: "var(--color-graphite)",
        champagne: {
          DEFAULT: "var(--color-champagne)",
          light: "var(--color-champagne-light)",
        },
        platinum: "var(--color-platinum)",
        mist: "var(--color-mist)",
        ivory: "var(--color-ivory)",
        crimson: "var(--color-crimson)",
        electric: "var(--color-electric)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      fontSize: {
        hero: "var(--size-hero)",
        section: "var(--size-section)",
        subsection: "var(--size-subsection)",
        body: "var(--size-body)",
        label: "var(--size-label)",
      },
      letterSpacing: {
        wide: "var(--tracking-wide)",
      },
      transitionTimingFunction: {
        luxury: "var(--ease-luxury)",
        dramatic: "var(--ease-dramatic)",
      },
      transitionDuration: {
        fast: "var(--duration-fast)",
        medium: "var(--duration-medium)",
        slow: "var(--duration-slow)",
        cinematic: "var(--duration-cinematic)",
      },
    },
  },
  plugins: [],
}
