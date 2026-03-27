/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      fontFamily: {
        // font to use for body text, paragraphs, and general content
        sans: ["Inter Variable", "ui-sans-serif", "system-ui"],
        // font to use for headings, hero sections, and badges
        display: ["Onest Variable", "sans-serif"],
      },
    },
  },
  plugins: [],
};
