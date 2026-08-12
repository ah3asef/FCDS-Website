import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  Building2,
  GraduationCap,
  Megaphone,
  CalendarDays,
  Users,
  Phone,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import "../styles/Home.css";
import heroImage from "../assets/hero.png";
import SectionTitle from "../components/SectionTitle/SectionTitle";
import NewsCard from "../components/NewsCard/NewsCard";
import AnnouncementCard from "../components/AnnouncementCard/AnnouncementCard";
import DepartmentCard from "../components/DepartmentCard/DepartmentCard";
import ServiceCard from "../components/ServiceCard/ServiceCard";
import EventCard from "../components/EventCard/EventCard";
import news from "../data/news";
import announcements from "../data/announcements";
import departments from "../data/departments";
import services from "../data/services";
import events from "../data/events";

const quickLinks = [
  { to: "/departments", key: "departments", Icon: Building2 },
  { to: "/programs", key: "programs", Icon: GraduationCap },
  { to: "/announcements", key: "announcements", Icon: Megaphone },
  { to: "/events", key: "events", Icon: CalendarDays },
  { to: "/faculty", key: "faculty", Icon: Users },
  { to: "/contact", key: "contact", Icon: Phone },
];

const statistics = [
  { number: "6", key: "programs" },
  { number: "QS 2026", key: "qs" },
  { number: "2", key: "cohorts" },
  { number: "548K+", key: "visitors" },
];

function Home() {
  const { t, i18n } = useTranslation();
  const Arrow = i18n.language === "ar" ? ArrowLeft : ArrowRight;

  return (
    <main className="home">
      {/* Hero */}
      <section className="home__hero">
        <div className="home__hero-content">
          <p className="home__hero-subtitle">
            {t("home.hero.subtitle")}
          </p>

          <h1 className="home__hero-title">
            {t("home.hero.title")}
          </h1>

          <p className="home__hero-description">
            {t("home.hero.description")}
          </p>

          <div className="home__hero-actions">
            <Link to="/about" className="home__hero-button">
              {t("home.hero.learnMore")}
            </Link>

            <Link
              to="/programs"
              className="home__hero-button home__hero-button--outline"
            >
              {t("home.hero.explorePrograms")}
            </Link>
          </div>
        </div>

        <div className="home__hero-image">
          <img
            src={heroImage}
            alt={t("home.hero.imageAlt")}
            loading="eager"
          />
        </div>
      </section>

      {/* Introduction */}
      <section className="home__introduction">
        <SectionTitle
          title={t("home.introduction.title")}
          description={t("home.introduction.description")}
        />

        <Link to="/about" className="home__introduction-button">
          {t("home.introduction.learnMore")}
        </Link>
      </section>

      {/* News */}
      <section className="home__section home__section--tinted">
        <SectionTitle
          title={t("home.news.title")}
          description={t("home.news.description")}
        />

        <div className="home__grid">
          {news.slice(0, 3).map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>

        <div className="home__section-action">
          <Link to="/news" className="home__section-link">
            <span>{t("home.news.viewAll")}</span>
            <Arrow size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Announcements */}
      <section className="home__section">
        <SectionTitle
          title={t("home.announcements.title")}
          description={t("home.announcements.description")}
        />

        <div className="home__grid">
          {announcements.slice(0, 3).map((item) => (
            <AnnouncementCard key={item.id} item={item} />
          ))}
        </div>

        <div className="home__section-action">
          <Link to="/announcements" className="home__section-link">
            <span>{t("home.announcements.viewAll")}</span>
            <Arrow size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Departments */}
      <section className="home__section home__section--tinted">
        <SectionTitle
          title={t("home.departments.title")}
          description={t("home.departments.description")}
        />

        <div className="home__grid">
          {departments.map((department) => (
            <DepartmentCard key={department.id} department={department} />
          ))}
        </div>

        <div className="home__section-action">
          <Link to="/departments" className="home__section-link">
            <span>{t("home.departments.viewAll")}</span>
            <Arrow size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Statistics */}
      <section className="home__statistics">
        <SectionTitle
          title={t("home.statistics.title")}
          description={t("home.statistics.description")}
        />

        <div className="home__statistics-list">
          {statistics.map((stat) => (
            <div className="home__statistics-item" key={stat.key}>
              <strong className="home__statistics-number">{stat.number}</strong>
              <span className="home__statistics-label">
                {t(`home.statistics.${stat.key}`)}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="home__section home__section--tinted">
        <SectionTitle
          title={t("home.services.title")}
          description={t("home.services.description")}
        />

        <div className="home__grid">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="home__section-action">
          <Link to="/services" className="home__section-link">
            <span>{t("home.services.viewAll")}</span>
            <Arrow size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Quick Links */}
      <section className="home__quick-links">
        <SectionTitle
          title={t("home.quickLinks.title")}
          description={t("home.quickLinks.description")}
        />

        <ul className="home__quick-links-list">
          {quickLinks.map(({ to, key, Icon }) => (
            <li key={key}>
              <Link to={to} className="home__quick-link">
                <span className="home__quick-link-icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <span>{t(`home.quickLinks.links.${key}`)}</span>
                <Arrow size={16} className="home__quick-link-arrow" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Events */}
      <section className="home__section home__section--tinted">
        <SectionTitle
          title={t("home.events.title")}
          description={t("home.events.description")}
        />

        <div className="home__events-list">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
