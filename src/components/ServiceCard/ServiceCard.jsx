import { useTranslation } from "react-i18next";
import { getLocalized } from "../../utils/localize";
import "./ServiceCard.css";

function ServiceCard({ service, categoryLabel }) {
  const { i18n } = useTranslation();
  const lang = i18n.language;
  const Icon = service.icon;

  return (
    <article className="service-card">
      <div className="service-card__icon" aria-hidden="true">
        <Icon size={28} strokeWidth={1.75} />
      </div>

      {categoryLabel && (
        <span className="service-card__category">{categoryLabel}</span>
      )}

      <h3 className="service-card__title">{getLocalized(service.title, lang)}</h3>

      <p className="service-card__description">
        {getLocalized(service.description, lang)}
      </p>
    </article>
  );
}

export default ServiceCard;
