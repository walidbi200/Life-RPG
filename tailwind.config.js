/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'rpg-gold': '#FFD700',
        'rpg-silver': '#C0C0C0',
        'rpg-bronze': '#CD7F32',
        'rpg-health': '#FF4444',
        'rpg-energy': '#44FF44',
        'rpg-exp': '#4A90E2',
        'rpg-dark': '#1a1a2e',
        'rpg-darker': '#16213e',
        'rpg-accent': '#0f3460',
      },
      fontFamily: {
        'rpg': ['Cinzel', 'serif'],
        'rpg-body': ['Crimson Text', 'serif'],
      },
      backgroundImage: {
        'rpg-pattern': "url('/images/rpg-bg.jpg')",
        'kingdom-map': "url('/images/kingdom-map.jpg')",
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #FFD700' },
          '100%': { boxShadow: '0 0 20px #FFD700, 0 0 30px #FFD700' },
        }
      }
    },
  },
  plugins: [],
}
