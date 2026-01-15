/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", 
  ],
  theme: {
    extend: {
      animation: {
        move1: 'move1 0.8s ease-in-out',
        move2: 'move2 0.8s ease-in-out',
        text_appear:"text_appear 1s ease-out"
      },
      keyframes: {
        move1: {
          '0%': {
            transform: 'translateX(-70%)',
          },
          '100%': {
            transform: 'translateX(0%)',
          },
        },
        move2: {
          '0%': {
            transform: 'translateX(70%)',
          },
          '100%': {
            transform: 'translateX(0%)',
          },
        },
        text_appear:{
          '0%': {opacity:0},
          '50%': {opacity:0.5},
          '100%': {opacity:1}
        }
      },
    },
  },
  plugins: [],
}