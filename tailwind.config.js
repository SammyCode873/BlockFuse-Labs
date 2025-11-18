/** @type {import('tailwindcss').Config} */
export default {
  content: ["./dist/**/*.{html,js}"],
  theme: {
    extend: {
      screens: {
        'xs': '360px',    // extra small devices
        'infinix': '720px',    // your custom smartphone width
        'xl2': '1440px',  // super large screens
      },
    },
  },
  plugins: [],
}
