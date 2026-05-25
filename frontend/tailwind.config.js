export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#073b4c',
        accent: '#f4a261',
        surface: '#0f172a',
        panel: '#112240',
        glow: '#38bdf8',
      },
      boxShadow: {
        glass: '0 10px 40px rgba(15,23,42,0.25)',
      },
    },
  },
  plugins: [],
};
