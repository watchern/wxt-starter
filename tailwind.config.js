import colors from 'tailwindcss/colors'
import { addDynamicIconSelectors } from '@iconify/tailwind'

export default {
  darkMode: 'class',
  content: [
    './entrypoints/**/*.{html,vue,ts,tsx,js,jsx}',
    './components/**/*.{vue,ts,tsx,js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: colors.sky,
        gray: colors.neutral
      }
    }
  },
  plugins: [addDynamicIconSelectors()]
}
