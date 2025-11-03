import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f5f9ff",
          100: "#dfeaff",
          200: "#c0d4ff",
          300: "#95b4ff",
          400: "#6c91ff",
          500: "#456aff",
          600: "#2e4edf",
          700: "#2139b1",
          800: "#192a84",
          900: "#111c57"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        elevation: "0 25px 50px -12px rgba(15, 23, 42, 0.35)"
      },
      backgroundImage: {
        "grid-radial":
          "radial-gradient(circle at center, rgba(69,106,255,0.2) 0%, rgba(69,106,255,0) 60%), linear-gradient(120deg, rgba(148,163,184,0.15) 0%, rgba(148,163,184,0) 40%)"
      }
    }
  },
  plugins: []
};

export default config;
