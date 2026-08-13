import { useTranslation } from "react-i18next";
import "./Loading.css";

function Loading({ message }) {
  const { t } = useTranslation();

  return (
    <div className="loading" role="status" aria-live="polite">
      <span className="loading__spinner" aria-hidden="true" />
      <p className="loading__text">{message || t("common.loading")}</p>
    </div>
  );
}

export default Loading;
