import { useTranslation } from "react-i18next";
import {
  Eye,
  Target,
  GraduationCap,
  FlaskConical,
  Wrench,
  HeartHandshake,
  BadgeCheck,
  Building2,
  Clock,
} from "lucide-react";
import "./About.css";
import PageBanner from "../components/PageBanner/PageBanner";
import SectionTitle from "../components/SectionTitle/SectionTitle";

const objectiveIcons = {
  education: GraduationCap,
  research: FlaskConical,
  skills: Wrench,
  community: HeartHandshake,
  quality: BadgeCheck,
};

function About() {
  const { t } = useTranslation();

  const objectiveKeys = [
    "education",
    "research",
    "skills",
    "community",
    "quality",
  ];

  const statistics = [
    { number: "120+", key: "programs" },
    { number: "5000+", key: "students" },
    { number: "200+", key: "faculty" },
    { number: "15+", key: "years" },
  ];

  return (
    <main className="about">
      <PageBanner
        title={t("about.banner.title")}
        description={t("about.banner.description")}
      />

      {/* Intro */}
      <section className="about__section">
        <SectionTitle title={t("about.intro.title")} />
        <div className="about__intro">
          <div className="about__intro-icon" aria-hidden="true">
            <Building2 size={28} strokeWidth={1.75} />
          </div>
          <p className="about__paragraph">{t("about.intro.description")}</p>
        </div>
      </section>

      {/* History */}
      <section className="about__section about__section--tinted">
        <SectionTitle title={t("about.history.title")} />
        <div className="about__history">
          <div className="about__history-icon" aria-hidden="true">
            <Clock size={28} strokeWidth={1.75} />
          </div>
          <div className="about__history-text">
            <p className="about__paragraph">{t("about.history.paragraph1")}</p>
            <p className="about__paragraph">{t("about.history.paragraph2")}</p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="about__section">
        <div className="about__cards">
          <article className="about__card">
            <div className="about__card-icon" aria-hidden="true">
              <Eye size={28} strokeWidth={1.75} />
            </div>
            <h3 className="about__card-title">{t("about.vision.title")}</h3>
            <p className="about__card-text">{t("about.vision.description")}</p>
          </article>

          <article className="about__card">
            <div className="about__card-icon" aria-hidden="true">
              <Target size={28} strokeWidth={1.75} />
            </div>
            <h3 className="about__card-title">{t("about.mission.title")}</h3>
            <p className="about__card-text">{t("about.mission.description")}</p>
          </article>
        </div>
      </section>

      {/* Objectives */}
      <section className="about__section about__section--tinted">
        <SectionTitle
          title={t("about.objectives.title")}
          description={t("about.objectives.description")}
        />

        <ul className="about__objectives">
          {objectiveKeys.map((key) => {
            const Icon = objectiveIcons[key];
            return (
              <li className="about__objective" key={key}>
                <span className="about__objective-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <span className="about__objective-text">
                  {t(`about.objectives.items.${key}`)}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Statistics */}
      <section className="about__section">
        <SectionTitle
          title={t("about.statistics.title")}
          description={t("about.statistics.description")}
        />

        <div className="about__statistics">
          {statistics.map((stat) => (
            <div className="about__statistics-item" key={stat.key}>
              <strong className="about__statistics-number">{stat.number}</strong>
              <span className="about__statistics-label">
                {t(`about.statistics.${stat.key}`)}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default About;
