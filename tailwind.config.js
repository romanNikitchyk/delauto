/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    /*
     * Брейкпоинты mobile-first, повторяют адаптив исходного сайта:
     *  base  — телефон (<560)
     *  sm    — 560+   (большой телефон)
     *  md    — 851+   (планшет / десктопная раскладка)
     *  lg    — 1101+  (узкий ноутбук)
     *  xl    — 1280+
     *  2xl   — 1440+  (MacBook Air / Pro 14")
     *  3xl   — 1680+  (MacBook Pro 16", iMac 24")
     *  4xl   — 2200+  (iMac 27", Studio Display)
     */
    screens: {
      xs: '401px',
      sm: '560px',
      md: '851px',
      lg: '1101px',
      xl: '1280px',
      '2xl': '1440px',
      '3xl': '1680px',
      '4xl': '2200px',
    },
    extend: {
      colors: {
        bg: '#07090d',
        panel: '#0d1118',
        line: '#232b38',
        muted: '#9ba6b5',
        accent: '#d8ff35',
        'accent-ink': '#111500',
        'btn-dark': '#171d26',
      },
      fontFamily: {
        sans: ['Inter', 'Arial', 'sans-serif'],
      },
      backgroundImage: {
        'page': 'linear-gradient(180deg,#080a0e 0%,#0a0e14 55%,#07090d 100%)',
        'hero-glow':
          'radial-gradient(ellipse 58% 100% at 90% 0%,rgba(216,255,53,.17),rgba(216,255,53,.05) 45%,transparent 72%)',
        'card': 'linear-gradient(145deg,#10151d,#0c1016)',
        'panel-grad': 'linear-gradient(145deg,#10151d,#0b0f15)',
        'car-img': 'radial-gradient(circle at 60% 40%,#37414f,#111721 55%,#090c11)',
        'cta': 'radial-gradient(circle at 80% 30%,rgba(216,255,53,.12),transparent 40%)',
      },
      boxShadow: {
        toast: '0 15px 50px #0008',
      },
    },
  },
  plugins: [],
}
