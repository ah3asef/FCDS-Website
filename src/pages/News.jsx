import { useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import PageBanner from "../components/PageBanner/PageBanner";
import NewsCard from "../components/NewsCard/NewsCard";
import SearchBar from "../components/SearchBar/SearchBar";
import Filter from "../components/Filter/Filter";
import Loading from "../components/Loading/Loading";
import EmptyState from "../components/EmptyState/EmptyState";
import ErrorState from "../components/ErrorState/ErrorState";
import useSimulatedAsyncData from "../hooks/useSimulatedAsyncData";
import newsData from "../data/news";
import "../styles/News.css";

function News() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const loadNews = useCallback(() => newsData, []);

  const { status, data, error, retry } = useSimulatedAsyncData(loadNews);

  const categoryOptions = useMemo(
    () => [
      { value: "all", label: t("news.categories.all") },
      { value: "achievements", label: t("news.categories.achievements") },
      { value: "events", label: t("news.categories.events") },
      { value: "general", label: t("news.categories.general") },
    ],
    [t]
  );

  const filteredNews = useMemo(() => {
    if (!data) return [];
    const normalizedQuery = query.trim().toLowerCase();

    return data.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!normalizedQuery) return true;

      const searchable = [
        item.title,
        item.description,
        ...(item.content || []),
      ]
        .map((field) => (typeof field === "string" ? field : field[lang] || field.en || ""))
        .join(" ")
        .toLowerCase();

      return searchable.includes(normalizedQuery);
    });
  }, [data, query, category, lang]);

  return (
    <div className="news-page">
      <PageBanner
        title={t("news.banner.title")}
        description={t("news.banner.description")}
      />

      {status === "loading" && <Loading />}

      {status === "error" && <ErrorState title={error?.message} onRetry={retry} />}

      {status === "success" && (
        <section className="news-page__section">
          <div className="news-page__toolbar">
            <SearchBar value={query} onChange={setQuery} />
            <Filter
              label={t("filter.searchLabel")}
              value={category}
              onChange={setCategory}
              options={categoryOptions}
            />
          </div>

          {data.length === 0 ? (
            <EmptyState title={t("news.empty")} />
          ) : filteredNews.length === 0 ? (
            <EmptyState
              title={t("filter.noResults")}
              description={t("filter.noResultsDescription")}
            />
          ) : (
            <div className="news-page__grid">
              {filteredNews.map((item) => (
                <div className="news-page__item" key={item.id}>
                  <span className="news-page__badge">
                    {t(`news.categories.${item.category}`)}
                  </span>
                  <NewsCard item={item} />
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default News;
