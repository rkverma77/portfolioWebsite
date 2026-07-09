/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: 'rgb(var(--color-void) / <alpha-value>)',
        graphite: 'rgb(var(--color-graphite) / <alpha-value>)',
        phosphor: 'rgb(var(--color-phosphor) / <alpha-value>)',
        steel: 'rgb(var(--color-steel) / <alpha-value>)',
        signal: 'rgb(var(--color-signal) / <alpha-value>)',
        copper: 'rgb(var(--color-copper) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'hud-bracket-tl': 'linear-gradient(to right, var(--tw-gradient-stops))', // custom utilities in css is better
      }
    },
  },
  plugins: [],
}
