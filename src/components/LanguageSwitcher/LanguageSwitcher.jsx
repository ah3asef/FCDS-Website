import { useEffect } from "react";
import { useTranslation } from "react-i18next";

const rtlLanguages = ["ar", "he", "fa", "ur"];

function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const setDocumentDirection = (language) => {
    const dir = rtlLanguages.includes(language) ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
  };

  useEffect(() => {
    setDocumentDirection(i18n.language);

    const handleLanguageChanged = (language) => {
      setDocumentDirection(language);
    };

    i18n.on("languageChanged", handleLanguageChanged);
    return () => {
      i18n.off("languageChanged", handleLanguageChanged);
    };
  }, [i18n]);

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => changeLanguage("en")}
        disabled={i18n.language === "en"}
      >
        English
      </button>

      <button
        type="button"
        onClick={() => changeLanguage("ar")}
        disabled={i18n.language === "ar"}
      >
        العربية
      </button>
    </div>
  );
}

export default LanguageSwitcher;
