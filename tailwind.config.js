export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        dark: "#0a0a0a",
        grayText: "#9ca3af"
      },
      fontSize: {
        hero: "clamp(3rem, 8vw, 6rem)"
      }
    }
  },
  plugins: []
};
