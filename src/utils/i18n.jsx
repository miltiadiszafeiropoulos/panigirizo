import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enTranslation from "../locales/english.json";
import grTranslation from "../locales/greek.json";

const resources = {
  en: { translation: enTranslation },
  gr: { translation: grTranslation },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem("i18nextLng") || "gr", // ✅ persist or default to Greek
    fallbackLng: "gr",
    interpolation: {
      escapeValue: false,
    },
  });

// Optional: Update localStorage when language changes
i18n.on("languageChanged", (lng) => {
  localStorage.setItem("i18nextLng", lng);
});

export default i18n;
