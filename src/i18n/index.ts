import { createI18n } from 'vue-i18n'
import en from '../locales/en.json'
import es from '../locales/es.json'

const savedLocale = localStorage.getItem('locale') || 'en'
const locale = ['en', 'es'].includes(savedLocale) ? savedLocale : 'en'

const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: locale,
  fallbackLocale: 'en',
  messages: { en, es },
})

export default i18n
