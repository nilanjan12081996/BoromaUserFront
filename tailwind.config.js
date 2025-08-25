/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    'node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
        fontFamily: {
           'Plus-Jakarta-Sans': ['Plus Jakarta Sans'],
           'Barlow-Condensed': ['Barlow Condensed'],
        }
     }
  },
  plugins: [
    require('flowbite/plugin')
  ],
}

