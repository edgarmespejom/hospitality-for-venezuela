import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        coral: "#F36B5B",
        teal: "#0F6B6E",
        mango: "#F4A340",
        palm: "#4B7F52",
        sand: "#D9C7B0",
        cream: "#F8F2E8",
        charcoal: "#2F3A40",
        espresso: "#41362F",
      },
      fontFamily: {
        sans: ["Nunito", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
