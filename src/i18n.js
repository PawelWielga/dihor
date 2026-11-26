import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from './locales/en.json';
import pl from './locales/pl.json';

// Polski jest językiem domyślnym. Angielski włącza się przełącznikiem
// (zapamiętywany w localStorage) albo parametrem ?lng=en.
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      pl: { translation: pl },
    },
    supportedLngs: ['pl', 'en'],
    load: 'languageOnly',
    detection: {
      order: ['querystring', 'localStorage'],
      lookupQuerystring: 'lng',
      caches: ['localStorage'],
    },
    fallbackLng: 'pl',
    interpolation: {
      escapeValue: false,
    },
  });

function syncDocumentLanguage(lng) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = String(lng || 'pl').slice(0, 2);
  }
}

syncDocumentLanguage(i18n.resolvedLanguage || i18n.language);
i18n.on('languageChanged', syncDocumentLanguage);

export default i18n;
