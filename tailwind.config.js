/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#F6F8FA',
          100: '#EAEFF5',
          200: '#D5DFEC',
          300: '#A9BED6',
          400: '#7395BC',
          500: '#466D9A',
          600: '#2E4C73',
          700: '#203653',
          800: '#142236',
          850: '#0E1726',
          900: '#0A101A',
          950: '#070A0F',
          DEFAULT: '#070A0F',
        },
        ivory: {
          50: '#FDFCF9',
          100: '#FAF7F0',
          200: '#F4EFE6',
          300: '#E8DFCF',
          400: '#D6C7AF',
          500: '#BEA98C',
          600: '#9C8666',
          700: '#75644C',
          800: '#524634',
          900: '#332B20',
          DEFAULT: '#FAF7F0',
        },
        teal: {
          50: '#E6FCF8',
          100: '#C2F9F0',
          200: '#8CF4E3',
          300: '#4DECD4',
          400: '#1CE1C5',
          500: '#00D2B4',
          600: '#00B89D',
          700: '#008C77',
          800: '#026D5D',
          900: '#04594C',
          950: '#00332B',
          DEFAULT: '#00D2B4',
        },
        electric: {
          teal: '#00E5C9',
          DEFAULT: '#00D2B4',
          glow: '#5DF6E0',
          dark: '#008C77',
        },
        // Backward compatibility mappings to Electric Teal & Ink Black
        bbd: {
          yellow: '#00D2B4',
          gold: '#00E5C9',
          darkYellow: '#008C77',
          navy: '#070A0F',
          purple: '#7C3AED',
          accent: '#00D2B4',
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-subtle': 'bounce 2s infinite',
        'drive': 'drive 12s linear infinite',
      },
      keyframes: {
        drive: {
          '0%': { transform: 'translateX(-20%)' },
          '100%': { transform: 'translateX(120%)' },
        }
      }
    },
  },
  plugins: [],
}
