import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF9F6',
        charcoal: '#1A1A1A',
        terracotta: '#C1666B',
        sand: '#E8E4DF',
        sage: '#9CAF88',
        ink: '#2D2D2D',
        mist: '#F5F3EF',
      },
      fontFamily: {
        display: ['Instrument Serif', 'serif'],
        body: ['IBM Plex Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
