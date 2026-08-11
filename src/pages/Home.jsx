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
import "./Home.css";
import heroImage from "../assets/hero.png";
import SectionTitle from "../components/SectionTitle/SectionTitle";
import NewsCard from "../components/NewsCard/NewsCard";
import AnnouncementCard from "../components/AnnouncementCard/AnnouncementCard";
import ProgramCard from "../components/ProgramCard/ProgramCard";
import ServiceCard from "../components/ServiceCard/ServiceCard";
import EventCard from "../components/EventCard/EventCard";
import news from "../data/news";
import announcements from "../data/announcements";
import programs from "../data/programs";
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
          {news.map((item) => (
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
          {announcements.map((item) => (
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

      {/* Programs */}
      <section className="home__section home__section--tinted">
        <SectionTitle
          title={t("home.programs.title")}
          description={t("home.programs.description")}
        />

        <div className="home__grid">
          {programs.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>

        <div className="home__section-action">
          <Link to="/programs" className="home__section-link">
            <span>{t("home.programs.viewAll")}</span>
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
          <div className="home__statistics-item">
            <strong className="home__statistics-number">120+</strong>
            <span className="home__statistics-label">
              {t("home.statistics.programs")}
            </span>
          </div>

          <div className="home__statistics-item">
            <strong className="home__statistics-number">5000+</strong>
            <span className="home__statistics-label">
              {t("home.statistics.students")}
            </span>
          </div>

          <div className="home__statistics-item">
            <strong className="home__statistics-number">200+</strong>
            <span className="home__statistics-label">
              {t("home.statistics.faculty")}
            </span>
          </div>

          <div className="home__statistics-item">
            <strong className="home__statistics-number">15+</strong>
            <span className="home__statistics-label">
              {t("home.statistics.years")}
            </span>
          </div>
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
