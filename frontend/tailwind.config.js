/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1e3a5f',
          50:  '#e8f0fb',
          100: '#c5d7f5',
          200: '#9dbcec',
          300: '#74a0e3',
          400: '#4b85da',
          500: '#2563eb',
          600: '#1d50c4',
          700: '#163d9c',
          800: '#0e2a74',
          900: '#1e3a5f',
        },
        gray: {
          50:  '#f8fafc',
          100: '#f0f4f8',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(30,58,95,0.08)',
        'card-hover': '0 8px 30px rgba(30,58,95,0.15)',
      },
    },
  },
  plugins: [],
}
