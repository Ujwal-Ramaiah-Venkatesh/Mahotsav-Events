/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#281630',
          dark: '#1D0F24',
          deep: '#14091B',
          tint: '#EFE8F4',
        },
        canvas: {
          DEFAULT: '#FAF8FB',
          warm: '#F2EDF5',
        },
        ink: '#19131D',
        muted: '#5E5466',
        accent: {
          DEFAULT: '#C98E79',
          light: '#E2B7A7',
          gold: '#C99A4E',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 20px 50px -15px rgba(25, 19, 29, 0.14)',
        card: '0 10px 30px -10px rgba(40, 22, 48, 0.08)',
      },
    },
  },
  plugins: [],
};
