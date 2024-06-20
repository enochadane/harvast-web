import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        'custom-gray': '#F9F9F9',
        'custom-gray-600': '#475467',
        'custom-gray-700': '#344054',
        'gray-dark': '#727272',
        'gray-lighter': '#F2F2F2',
        'gray-light': '#E4E4E4',
        'gray-lightest': '#F9F9F9',
        'lavender-light': '#F4EDF7',
        'purple-dark': '#954BAF',
        'blue-lightest': '#EDF2FE',
        'blue-medium': '#4976F4',
        'orange-lightest': '#FBF4EC',
        'yellow-medium': '#D28E3D',
        'custom-gray-lightest': '#FAFBFB',
        'custom-gray-light': '#D8D8D8',
        'custom-green': '#EEF5F0',
        'custom-green-alt': '#589E67',
        'custom-gray-lighter-alt': '#E8E8E8',
      },
      screens: {
        'xl-2xl': '1350px',
      },
      keyframes: {
        vibrate: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-4px)' },
          '50%': { transform: 'translateX(4px)' },
          '75%': { transform: 'translateX(-4px)' },
        },
      },
      animation: {
        vibrate: 'vibrate 0.3s linear',
      },
    },
  },
  plugins: [],
};
export default config;
