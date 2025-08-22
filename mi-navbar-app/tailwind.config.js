{/* archivos debe escanear (./index.html, ./src/* {js,ts,jsx,tsx}) para generar solo las clases*/}

/** @type {import("tailwindcss").Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
