import { useTranslation } from "react-i18next";
import { AlertTriangle } from "lucide-react";
import "./ErrorState.css";

function ErrorState({ title, onRetry }) {
  const { t } = useTranslation();

  return (
    <div className="error-state" role="alert">
      <span className="error-state__icon" aria-hidden="true">
        <AlertTriangle size={32} strokeWidth={1.5} />
      </span>
      <h3 className="error-state__title">{title || t("common.error")}</h3>
      {onRetry && (
        <button type="button" className="error-state__retry" onClick={onRetry}>
          {t("common.retry")}
        </button>
      )}
    </div>
  );
}

export default ErrorState;
