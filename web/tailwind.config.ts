import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#ad2bee",
        "background-dark": "#1c1022",
        "background-card": "#231c27",
        "text-muted": "#b09db9",
      },
      fontFamily: {
        display: ["var(--font-jakarta)", "Plus Jakarta Sans", "system-ui"],
        body: ["var(--font-jakarta)", "Plus Jakarta Sans", "system-ui"],
      },
      borderRadius: {
        DEFAULT: "1rem",
        lg: "2rem",
        xl: "3rem",
      },
    },
  },
  plugins: [],
};
export default config;
