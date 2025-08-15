module.exports = {
  darkMode: 'class', // This is crucial
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0a192f',
          card: '#112240',
          text: '#ccd6f6',
        },
      },
    },
  },
  plugins: [],
}