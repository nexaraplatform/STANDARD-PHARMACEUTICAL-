/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'executive-green': '#1B5E20',
        'executive-green-dark': '#0D3D11',
        'pharma-white': '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        vazir: ['Vazirmatn', 'sans-serif'],
      },
      boxShadow: {
        'capsule': 'inset 2px 2px 5px rgba(255,255,255,0.7), 8px 8px 16px rgba(0,0,0,0.08), -8px -8px 16px rgba(255,255,255,0.9)',
        'neumorphic': '8px 8px 16px rgba(0,0,0,0.08), -8px -8px 16px rgba(255,255,255,0.9)',
        'neumorphic-inset': 'inset 8px 8px 16px rgba(0,0,0,0.08), inset -8px -8px 16px rgba(255,255,255,0.9)',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
