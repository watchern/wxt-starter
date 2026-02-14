import { defineConfig } from 'wxt'
import vue from '@vitejs/plugin-vue'
import vueI18n from '@intlify/unplugin-vue-i18n/vite'
// const path = require('path');
import path from 'node:path';


// See https://wxt.dev/api/config.html
export default defineConfig({
  imports: {
    presets: ['vue'],
    addons: {
      vueTemplate: true
    }
  },
  manifest: {
    permissions: ['storage'],
    name: '__MSG_extName__',
    description: '__MSG_extDescription__',
    default_locale: 'en'
  },
    alias: {
      '#utils': path.resolve(__dirname, 'utils/'),
      '#popup': path.resolve(__dirname, 'entrypoints/popup/'),
      '#content': path.resolve(__dirname, 'entrypoints/content/'),
    },
  vite: () => ({
    plugins: [
      vue(),
      vueI18n({
        include: 'assets/lang/*.json'
      })
    ],
  })
})
