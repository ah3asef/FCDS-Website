import { useCallback, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Loading from "../components/Loading/Loading";
import ErrorState from "../components/ErrorState/ErrorState";
import EmptyState from "../components/EmptyState/EmptyState";
import useSimulatedAsyncData from "../hooks/useSimulatedAsyncData";
import { getLocalized } from "../utils/localize";
import newsData from "../data/news";
import "../styles/NewsDetails.css";

function NewsDetails() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const loadNews = useCallback(() => newsData, []);

  const { status, error, retry } = useSimulatedAsyncData(loadNews);

  const item = useMemo(() => newsData.find((n) => String(n.id) === String(id)), [id]);

  return (
    <div className="news-details">
      {status === "loading" && <Loading />}

      {status === "error" && <ErrorState title={error?.message} onRetry={retry} />}

      {status === "success" && !item && (
        <EmptyState
          title={t("newsDetails.notFound")}
          description={t("newsDetails.notFoundDescription")}
        />
      )}

      {status === "success" && item && (
        <article className="news-details__article">
          <Link to="/news" className="news-details__back">
            <Arrow size={18} strokeWidth={2} aria-hidden="true" />
            {t("newsDetails.backToNews")}
          </Link>

          <span className="news-details__badge">
            {t(`news.categories.${item.category}`)}
          </span>

          <h1 className="news-details__title">{getLocalized(item.title, lang)}</h1>

          <p className="news-details__meta">
            {t("newsDetails.publishedOn", { date: getLocalized(item.date, lang) })}
          </p>

          <p className="news-details__description">
            {getLocalized(item.description, lang)}
          </p>

          <div className="news-details__content">
            {(item.content || []).map((paragraph, index) => (
              <p key={index} className="news-details__paragraph">
                {getLocalized(paragraph, lang)}
              </p>
            ))}
          </div>
        </article>
      )}
    </div>
  );
}

export default NewsDetails;
