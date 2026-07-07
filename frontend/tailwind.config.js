/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0D1117',
        surface: '#161B22',
        'surface-hover': '#1C2128',
        border: '#30363D',
        'border-muted': '#21262D',
        ink: '#E6EDF3',
        'ink-muted': '#8B949E',
        accent: '#3FB950',
        'accent-dim': '#2EA043',
        link: '#58A6FF',
        danger: '#F85149',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
