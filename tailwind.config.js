/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./src/**/*.{html,ts}",
    "./node_modules/flowbite/**/*.js"
  ],

  theme: {
    extend: {

      colors: {
        primary: "#14181f",
        secondary: "#e8ecf3",
        accent: "#0d6cf2"
      },

      fontFamily: {
        heading: ["Space Grotesk", "system-ui"],
        body: ["DM Sans", "system-ui"]
      }

    }
  },

  plugins: [
    require('flowbite/plugin')
  ]
}