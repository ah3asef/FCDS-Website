import { useTranslation } from "react-i18next";
import { MapPin, ArrowRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { getLocalized } from "../../utils/localize";
import "./EventCard.css";

function EventCard({ event }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <article className="event-card">
      <div className="event-card__date" aria-hidden="true">
        <span className="event-card__day">{event.date.day}</span>
        <span className="event-card__month">{getLocalized(event.date.month, lang)}</span>
      </div>

      <div className="event-card__body">
        <h3 className="event-card__title">{getLocalized(event.title, lang)}</h3>

        <p className="event-card__location">
          <MapPin size={16} aria-hidden="true" />
          {getLocalized(event.location, lang)}
        </p>

        <p className="event-card__description">
          {getLocalized(event.description, lang)}
        </p>

        <Link to="/events" className="event-card__link">
          <span>{t("home.events.viewAll", { defaultValue: "View All Events" })}</span>
          <Arrow size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default EventCard;
