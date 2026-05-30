import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        rabbit: {
          pink: "#FF9EC4",
          coral: "#FF6F91",
          lavender: "#C9B6FF",
          carrot: "#FFB155",
          cream: "#FFF8F3",
          border: "#FFE0EC",
          cocoa: "#4A3F44",
          body: "#6E6168",
          muted: "#A99FA5",
          mint: "#7FD8A6",
          rose: "#FF7A7A",
        },
      },
      borderRadius: {
        card: "20px",
      },
      boxShadow: {
        soft: "0 4px 16px rgba(255,158,196,0.15)",
        "soft-lg": "0 8px 28px rgba(255,158,196,0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
