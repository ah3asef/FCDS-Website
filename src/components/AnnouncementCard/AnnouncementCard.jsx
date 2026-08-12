import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { getLocalized } from "../../utils/localize";
import "./AnnouncementCard.css";

function AnnouncementCard({ item }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <article className="announcement-card">
      <h3 className="announcement-card__title">{getLocalized(item.title, lang)}</h3>

      <p className="announcement-card__date">{getLocalized(item.date, lang)}</p>

      <p className="announcement-card__description">
        {getLocalized(item.description, lang)}
      </p>

      <Link to="/announcements" className="announcement-card__link">
        <span>{t("home.announcements.readMore", { defaultValue: "Read More" })}</span>
        <Arrow size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}

export default AnnouncementCard;
