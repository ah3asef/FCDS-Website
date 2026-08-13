import { useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Megaphone } from "lucide-react";
import PageBanner from "../components/PageBanner/PageBanner";
import Filter from "../components/Filter/Filter";
import Loading from "../components/Loading/Loading";
import EmptyState from "../components/EmptyState/EmptyState";
import ErrorState from "../components/ErrorState/ErrorState";
import useSimulatedAsyncData from "../hooks/useSimulatedAsyncData";
import { getLocalized } from "../utils/localize";
import announcementsData from "../data/announcements";
import "../styles/Announcements.css";

function Announcements() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";
  const [type, setType] = useState("all");

  const loadAnnouncements = useCallback(() => announcementsData, []);

  const { status, data, error, retry } = useSimulatedAsyncData(loadAnnouncements);

  const typeOptions = useMemo(
    () => [
      { value: "all", label: t("announcements.types.all") },
      { value: "academic", label: t("announcements.types.academic") },
      { value: "systems", label: t("announcements.types.systems") },
      { value: "general", label: t("announcements.types.general") },
    ],
    [t]
  );

  const filteredAnnouncements = useMemo(() => {
    if (!data) return [];
    if (type === "all") return data;
    return data.filter((item) => item.type === type);
  }, [data, type]);

  return (
    <div className="announcements-page">
      <PageBanner
        title={t("announcements.banner.title")}
        description={t("announcements.banner.description")}
      />

      {status === "loading" && <Loading />}

      {status === "error" && <ErrorState title={error?.message} onRetry={retry} />}

      {status === "success" && (
        <section className="announcements-page__section">
          <div className="announcements-page__toolbar">
            <Filter
              label={t("filter.searchLabel")}
              value={type}
              onChange={setType}
              options={typeOptions}
            />
          </div>

          {data.length === 0 ? (
            <EmptyState title={t("announcements.empty")} />
          ) : filteredAnnouncements.length === 0 ? (
            <EmptyState
              title={t("filter.noResults")}
              description={t("filter.noResultsDescription")}
            />
          ) : (
            <ul className="announcements-page__list">
              {filteredAnnouncements.map((item) => (
                <li className="announcements-page__item" key={item.id}>
                  <span className="announcements-page__icon" aria-hidden="true">
                    <Megaphone size={20} strokeWidth={1.75} />
                  </span>
                  <div className="announcements-page__body">
                    <div className="announcements-page__meta">
                      <span className="announcements-page__type">
                        {t(`announcements.types.${item.type}`)}
                      </span>
                      <span className="announcements-page__date">
                        {getLocalized(item.date, lang)}
                      </span>
                    </div>
                    <h2 className="announcements-page__title">
                      {getLocalized(item.title, lang)}
                    </h2>
                    <p className="announcements-page__description">
                      {getLocalized(item.description, lang)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}

export default Announcements;
