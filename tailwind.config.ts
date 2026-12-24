import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      colors: {
        surface: {
          DEFAULT: "#FFFFFF",
          subtle: "#F3F8FD",
          accent: "#E6F1FC",
        },
        navy: {
          DEFAULT: "#10233F",
          heading: "#0A2A57",
        },
        brand: {
          DEFAULT: "#0B5FB5",
          hover: "#084A90",
        },
        muted: "#50627C",
        border: {
          subtle: "#D2E0EF",
          soft: "#D7E6F7",
          mid: "#B5CCE6",
        },
        status: {
          green: "#077D4E",
          "green-bg": "#DFF4EA",
          "green-text": "#05613C",
          amber: "#B45309",
          "amber-bg": "#FEF3C7",
          "amber-text": "#92400E",
        },
      },
      borderRadius: {
        btn: "10px",
      },
    },
  },
  plugins: [],
};

export default config;
