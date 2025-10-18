// Setup for Vue I18n (multi-language support)
import { createI18n } from 'vue-i18n';
import { translations } from './translations';

// Create i18n instance
const i18n = createI18n({
  legacy: false, // Use Composition API mode
  locale: 'en', // Default language
  fallbackLocale: 'en', // Fallback if translation not found
  messages: translations // All translation messages
});

export default i18n;