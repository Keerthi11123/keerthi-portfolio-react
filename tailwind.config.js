/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'hsl(220 18% 6%)',
        card: 'hsl(220 18% 10%)',
        foreground: 'hsl(220 15% 92%)',
        muted: 'hsl(220 10% 65%)',
        primary: '#7cafff',
        secondary: '#9d8cff',
      },
      boxShadow: { soft: '0 10px 30px rgba(0,0,0,.35)' },
      borderRadius: { xl: '14px', '2xl': '20px' }
    }
  },
  plugins: [],
}