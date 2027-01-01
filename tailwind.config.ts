import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { "2xl": "1240px" },
    },
    extend: {
      colors: {
        ink: "#10110E",
        paper: "#F5F4ED",
        violet: "#61721C",
        orchid: "#D8F35A",
        cyan: "#D8F35A",
        muted: "#62635C",
        line: "#D9D8CF",
        lime: "#D8F35A",
        coral: "#F17E6D",
        sage: "#B8C9AD",
        blue: "#90ACE0",
        lilac: "#C3A1DB",
        soft: "#ECEBE3",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        display: ["var(--font-outfit)", "Outfit", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 80px rgba(16, 17, 14, 0.10)",
        card: "0 12px 36px rgba(16, 17, 14, 0.075)",
      },
      borderRadius: {
        "4xl": "1.25rem",
      },
      keyframes: {
        "float-soft": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-9px)" },
        },
        "shimmer-line": {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(180%)" },
        },
      },
      animation: {
        "float-soft": "float-soft 7s ease-in-out infinite",
        "shimmer-line": "shimmer-line 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
