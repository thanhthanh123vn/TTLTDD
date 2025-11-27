/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#007AFF", // Màu primary mặc định
          50: "#E5F2FF",
          100: "#CCE5FF",
          200: "#99CCFF",
          300: "#66B2FF",
          400: "#3399FF",
          500: "#007AFF", // Màu chính
          600: "#0062CC",
          700: "#004999",
          800: "#003166",
          900: "#001833",
        },
        secondary: "#5856D6",
        success: "#34C759",
        warning: "#FF9500",
        danger: "#FF3B30",
      },
    },
  },
  plugins: [],
};
