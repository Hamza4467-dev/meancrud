/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6366F1", // Indigo
          light: "#818CF8",
          dark: "#4F46E5",
        },
        secondary: {
          DEFAULT: "#8B5CF6", // Purple
          light: "#A78BFA",
          dark: "#7C3AED",
        },
        surface: "#FFFFFF",
        background: "#F1F5F9",
        textPrimary: "#0F172A",
        textSecondary: "#64748B",
        success: "#22C55E",
        danger: "#EF4444",
      },
    },
  },
  plugins: [],
};
