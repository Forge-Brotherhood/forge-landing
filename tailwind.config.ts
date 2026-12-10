import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      'xs': '475px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        ground: '#0E0D0C',
        deep: '#121010',
        surface: '#171513',
        raised: '#1F1C19',
        hairline: '#2B2723',
        label: '#F6F1EA',
        body: '#EEE8E0',
        secondary: '#C4BBB0',
        tertiary: '#9C9389',
        muted: '#6B6359',
        ink: '#17130F',
        gold: '#FFC83D',
        cyan: '#3DD6FF',
        magenta: '#FF5CC8',
        blue: '#6E8BFF',
        coral: '#FF8F5A',
        lime: '#9BE34B',
        violet: '#B07CFF',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
        serif: ['var(--font-lora)', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.7s ease-out',
        'fade-in-delay': 'fadeIn 0.8s ease-out 0.1s both',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
