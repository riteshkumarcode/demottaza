/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#14532D',
        action: '#1E7A3E',
        footer: '#0F2E1B',
        turmeric: '#F4C430',
        brownAccent: '#B7791F',
        datesBrown: '#5A2E1E',
        pageBg: '#F6F8F6',
        cardBg: '#FFFFFF',
        borderWarm: '#ECEAE0',
        ink: '#1B1F1A',
        muted: '#5B6358',
        organicBg: '#E6F2E8',
        organicText: '#1E5B32',
      },
      fontFamily: {
        heading: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Figtree"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        cardLg: '18px',
        banner: '24px',
        btn: '12px',
      },
      maxWidth: {
        container: '1320px',
      },
    },
  },
  plugins: [],
};
