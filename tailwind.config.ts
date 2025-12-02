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
        primary: {
          DEFAULT: "#6C63FF",
          light: "#8B85FF",
          dark: "#5046E5",
        },
        background: {
          DEFAULT: "#F0F4FF",
          dark: "#E8ECFF",
        },
        card: "#FFFFFF",
        success: {
          DEFAULT: "#4CAF50",
          light: "#E8F5E9",
        },
        warning: {
          DEFAULT: "#FF9800",
          light: "#FFF3E0",
        },
        error: {
          DEFAULT: "#F44336",
          light: "#FFEBEE",
        },
        streak: "#FF6B35",
        points: "#FFD700",
        text: {
          primary: "#1A1A2E",
          secondary: "#666666",
          muted: "#999999",
        },
        rank: {
          legend: "#FFD700",
          master: "#9B59B6",
          expert: "#3498DB",
          risingStar: "#2ECC71",
          achiever: "#E67E22",
          beginner: "#95A5A6",
        },
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "20px",
      },
      boxShadow: {
        sm: "0 2px 4px rgba(0, 0, 0, 0.1)",
        md: "0 4px 8px rgba(0, 0, 0, 0.15)",
        lg: "0 8px 16px rgba(0, 0, 0, 0.2)",
      },
      animation: {
        pulse: "pulse 2s ease-in-out infinite",
        fadeIn: "fadeIn 0.4s ease-out",
        slideUp: "slideUp 0.4s ease-out",
      },
      keyframes: {
        pulse: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.05)" },
        },
        fadeIn: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(40px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
