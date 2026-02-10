module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      colors: {
        vectoria: {
          primary: "#4c1d95",
          primarySoft: "#ede9fe",
          accent: "#0f172a"
        }
      }
    }
  },
  plugins: []
};

