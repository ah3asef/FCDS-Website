import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FileQuestion } from "lucide-react";
import "../styles/NotFound.css";

function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="not-found">
      <span className="not-found__icon" aria-hidden="true">
        <FileQuestion size={48} strokeWidth={1.5} />
      </span>
      <h1 className="not-found__title">{t("common.pageNotFound")}</h1>
      <p className="not-found__description">
        {t("common.pageNotFoundDescription")}
      </p>
      <Link to="/" className="not-found__button">
        {t("common.backToHome")}
      </Link>
    </div>
  );
}

export default NotFound;
