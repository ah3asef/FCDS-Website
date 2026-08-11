import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./en/en.json";
import ar from "./ar/ar.json";

const STORAGE_KEY = "fcds-language";

const getInitialLanguage = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored || "en";
};

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: en
      },
      ar: {
        translation: ar
      }
    },

    lng: getInitialLanguage(),
    fallbackLng: "en",

    interpolation: {
      escapeValue: false
    }
  });

i18n.on("languageChanged", (language) => {
  localStorage.setItem(STORAGE_KEY, language);
});

export default i18n;