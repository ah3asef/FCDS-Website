import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { MapPin } from "lucide-react";
import PageBanner from "../components/PageBanner/PageBanner";
import Loading from "../components/Loading/Loading";
import EmptyState from "../components/EmptyState/EmptyState";
import ErrorState from "../components/ErrorState/ErrorState";
import useSimulatedAsyncData from "../hooks/useSimulatedAsyncData";
import { getLocalized } from "../utils/localize";
import eventsData from "../data/events";
import "../styles/Events.css";

function Events() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";

  const loadEvents = useCallback(() => eventsData, []);

  const { status, data, error, retry } = useSimulatedAsyncData(loadEvents);

  return (
    <div className="events-page">
      <PageBanner
        title={t("events.banner.title")}
        description={t("events.banner.description")}
      />

      {status === "loading" && <Loading />}

      {status === "error" && <ErrorState title={error?.message} onRetry={retry} />}

      {status === "success" && (
        <section className="events-page__section">
          {data.length === 0 ? (
            <EmptyState title={t("events.empty")} />
          ) : (
            <ul className="events-page__list">
              {data.map((event) => (
                <li className="events-page__item" key={event.id}>
                  <span className="events-page__date" aria-hidden="true">
                    <span className="events-page__day">{event.date.day}</span>
                    <span className="events-page__month">
                      {getLocalized(event.date.month, lang)}
                    </span>
                    <span className="events-page__year">{event.date.year}</span>
                  </span>
                  <div className="events-page__body">
                    <h2 className="events-page__title">
                      {getLocalized(event.title, lang)}
                    </h2>
                    <p className="events-page__location">
                      <MapPin size={16} strokeWidth={1.75} aria-hidden="true" />
                      {getLocalized(event.location, lang)}
                    </p>
                    <p className="events-page__description">
                      {getLocalized(event.description, lang)}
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

export default Events;
