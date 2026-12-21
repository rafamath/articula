// i18n setup (ADR 0001): i18next + react-i18next, device language from expo-localization.
import { getLocales } from 'expo-localization';
import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import { FALLBACK_LANGUAGE, resolveLanguage } from './resolveLanguage';

export const resources = { en: { translation: en } } as const;
export const SUPPORTED_LANGUAGES = Object.keys(resources);

const i18n = createInstance();

// Bundled resources: init runs synchronously, so strings are ready on the first render.
// initReactI18next makes this instance the one useTranslation() uses.
i18n.use(initReactI18next).init({
  resources,
  lng: resolveLanguage(getLocales(), SUPPORTED_LANGUAGES),
  fallbackLng: FALLBACK_LANGUAGE,
  supportedLngs: SUPPORTED_LANGUAGES,
  interpolation: { escapeValue: false }, // React already escapes output.
});

export default i18n;
