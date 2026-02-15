import { createI18n } from 'vue-i18n'
import messages from '@intlify/unplugin-vue-i18n/messages'
import locales from "../assets/locales.js";

const browserLanguage = browser.i18n.getUILanguage()
const matchLocale = matchBrowserLocale(locales, [browserLanguage])
let browserLocale = 'en'
if (matchLocale.length) {
  browserLocale = matchLocale.sort((a, b) => b.score - a.score)[0].code
}
const i18n = createI18n({
  legacy: false,
  locale: browserLocale,
  fallbackLocale: 'en',
  messages: messages
})

export async function initUserSelectedLocale() {
  const userSelected = await storage.getItem('sync:lang')
  console.log('Initial locale:', userSelected);
  if (userSelected) {
    // @ts-expect-error wtf
    i18n.global.locale.value = userSelected
  }
}

export const $t = (messageName, substitutions = null) => {
  console.log(browser.i18n.getUILanguage(), browser.i18n.getMessage(messageName, substitutions))
  console.log(i18n.global.locale.value, i18n.global.t(messageName, substitutions))
  // browser.i18n 和 i18n.global底层默认都是en，也就是某语言未定义的国际化会以英文展示，当英文也未定义时展示参数名称
  // @ts-expect-error wtf
  return browser.i18n.getMessage(messageName, substitutions) || i18n.global.t(messageName, substitutions)
}
// 设置
initUserSelectedLocale()
export default i18n

function matchBrowserLocale(locales, browserLocales) {
  const matchedLocales = []

  // first pass: match exact locale.
  for (const [index, browserCode] of browserLocales.entries()) {
    const matchedLocale = locales.find(l => l.iso.toLowerCase() === browserCode.toLowerCase())
    if (matchedLocale) {
      matchedLocales.push({ code: matchedLocale.code, score: 1 - index / browserLocales.length })
      break
    }
  }

  // second pass: match only locale code part of the browser locale (not including country).
  for (const [index, browserCode] of browserLocales.entries()) {
    const languageCode = browserCode.split('-')[0].toLowerCase()
    const matchedLocale = locales.find(l => l.iso.split('-')[0].toLowerCase() === languageCode)
    if (matchedLocale) {
      // deduct a thousandth for being non-exact match.
      matchedLocales.push({ code: matchedLocale.code, score: 0.999 - index / browserLocales.length })
      break
    }
  }

  return matchedLocales
}
