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
    <div className="language-switcher" role="group" aria-label="Language">
      <button
        type="button"
        className="language-switcher__button"
        onClick={() => changeLanguage("en")}
        disabled={i18n.language === "en"}
        aria-pressed={i18n.language === "en"}
      >
        <span className="language-switcher__icon" aria-hidden="true">
          EN
        </span>
        English
      </button>

      <button
        type="button"
        className="language-switcher__button"
        onClick={() => changeLanguage("ar")}
        disabled={i18n.language === "ar"}
        aria-pressed={i18n.language === "ar"}
      >
        <span className="language-switcher__icon" aria-hidden="true">
          ع
        </span>
        العربية
      </button>
    </div>
  );
}

export default LanguageSwitcher;
