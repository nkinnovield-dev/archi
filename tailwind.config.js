/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-source-sans)', 'ui-sans-serif', 'system-ui'],
        display: ['var(--font-playfair)', 'serif'],
        primary: ['var(--font-inter)', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        architect: {
          black: 'var(--architect-black)',
          charcoal: 'var(--architect-charcoal)',
          white: 'var(--architect-white)',
          accent: 'var(--architect-accent)',
          'accent-light': 'var(--architect-accent-light)',
          gray: {
            900: 'var(--architect-gray-900)',
            800: 'var(--architect-gray-800)',
            700: 'var(--architect-gray-700)',
            600: 'var(--architect-gray-600)',
            500: 'var(--architect-gray-500)',
            400: 'var(--architect-gray-400)',
            300: 'var(--architect-gray-300)',
            200: 'var(--architect-gray-200)',
            100: 'var(--architect-gray-100)',
          },
        },
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      letterSpacing: {
        'tightest': '-0.075em',
        'architect': '-0.02em',
        'elegant': '0.01em',
      },
      lineHeight: {
        'tight': '1.2',
        'snug': '1.3',
        'elegant': '1.7',
      },
    },
  },
  plugins: [
    require('@tailwindcss/line-clamp'),
  ],
};