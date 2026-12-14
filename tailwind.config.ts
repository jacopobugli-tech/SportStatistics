import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#071522",
        panel: "#0D2030",
        aqua: "#37D6CE",
        pool: "#153A50"
      }
    }
  },
  plugins: []
};

export default config;
