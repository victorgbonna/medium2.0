/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './frontend/src/pages/**/*.{js,ts,jsx,tsx,mdx,html}',
    './frontend/src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './frontend/src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: "class",
  theme: {
    extend: {
      screens: {
        bgpc: { max: "2400px" },
        pc: { max: "1800px" },
        tablet: { max: "900px" },
        phone: { max: "540px" },
      },
      
      keyframes: {
        appear: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        bounce: {
          "0%": {
            transform: "scale(0.8)",
          },
          "100%": {
            transform: "scale(1)",
          },
        },
        drop: {
          "0%": { top: "-100px" },
          "100%": { top: "0px" },
        },
        twirl: {
          "0%": { transform: "translateY(100%)" },
        },
      },
      animation: {
        drop: "drop 1.2s ease-in",
        appear: "appear 1.2s ease-in",
        twirlf: "twirl 0.2s ease-in forwards",
        twirlb: "twirl 0.2s 0.2s ease-out forwards reverse",
      },
    },
  },
  variants: {
    extend: {
      backgroundColor: ["active"],
      animation: ["hover", "focus"],
      transform: ["hover"],
    },
  },
  plugins: [],
}
