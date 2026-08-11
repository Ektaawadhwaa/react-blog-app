/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
     colors: {
    paper: "#F5F1E8",
    "paper-dim": "#E9E1D2",

    ink: "#171A18",
    "ink-soft": "#4E554F",
    "ink-faint": "#737B74",

    hairline: "#C9C1B3",

    pine: {
        DEFAULT: "#245C4A",
        bright: "#31765E",
        light: "#DDEBE4",
        dark: "#183F33",
    },

    clay: {
        DEFAULT: "#C46F2D",
        light: "#F3DFCB",
        dark: "#914B1E",
    },

    danger: "#B3261E",

    cream: "#FFFDF8",
    charcoal: "#202522",
    "charcoal-light": "#303732",
},
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: {
        prose: "68ch",
      },
      boxShadow: {
        card: "0 1px 2px rgba(28,27,26,0.04), 0 8px 24px -12px rgba(28,27,26,0.12)",
        "card-hover": "0 2px 4px rgba(28,27,26,0.06), 0 16px 32px -12px rgba(28,27,26,0.18)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [],
}
