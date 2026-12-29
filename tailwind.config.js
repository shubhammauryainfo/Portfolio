/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx,mdx}",
    "./src/components/**/*.{js,jsx,ts,tsx,mdx}",
    "./src/data/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        logo: ["var(--font-logo)", "cursive"]
      },
      colors: {
        accent: {
          DEFAULT: "var(--accent-main)",
          alt: "var(--accent-alt)",
          pop: "var(--accent-pop)",
          cool: "var(--accent-cool)"
        },
        surface: {
          panel: "var(--panel-main)",
          card: "var(--card-alt)"
        },
        ink: "var(--ink-strong)"
      }
    }
  },
  plugins: []
};
