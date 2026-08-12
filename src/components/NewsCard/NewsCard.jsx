import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { getLocalized } from "../../utils/localize";
import "./NewsCard.css";

function NewsCard({ item }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <article className="news-card">
      <h3 className="news-card__title">{getLocalized(item.title, lang)}</h3>

      <p className="news-card__date">{getLocalized(item.date, lang)}</p>

      <p className="news-card__description">
        {getLocalized(item.description, lang)}
      </p>

      <Link to={`/news/${item.id}`} className="news-card__link">
        <span>{t("home.news.readMore", { defaultValue: "Read More" })}</span>
        <Arrow size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}

export default NewsCard;
