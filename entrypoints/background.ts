import { $t, initUserSelectedLocale } from "@/utils/i18n";

export default defineBackground(() => {
  console.log('Hello background!', browser.runtime.id, { id: browser.runtime.id })
  setInterval(async () => {
    await initUserSelectedLocale()
    const oldValue = await storage.getItem<number>('session:count');
    const newValue = (oldValue ?? 0) + 1;
    console.log(newValue, browser.i18n.getUILanguage(), $t('extDescription'), $t('extensionName'))
    await storage.setItem('session:count', newValue);
  }, 1000);

  console.log(browser.i18n.getUILanguage()) //  用于获取用户的语言设置。
  console.log($t('appName'));
  console.log($t('extensionName'));
})
