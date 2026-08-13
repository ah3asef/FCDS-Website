import { useTranslation } from "react-i18next";
import { Inbox } from "lucide-react";
import "./EmptyState.css";

function EmptyState({ title, description }) {
  const { t } = useTranslation();

  return (
    <div className="empty-state" role="status">
      <span className="empty-state__icon" aria-hidden="true">
        <Inbox size={32} strokeWidth={1.5} />
      </span>
      <h3 className="empty-state__title">{title || t("common.empty")}</h3>
      {description && <p className="empty-state__description">{description}</p>}
    </div>
  );
}

export default EmptyState;
