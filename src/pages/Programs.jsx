import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ArrowLeft, ChevronDown, GraduationCap } from 'lucide-react';
import PageBanner from '../components/PageBanner/PageBanner';
import SectionTitle from '../components/SectionTitle/SectionTitle';
import { academicRegulations } from '../data/academicRegulations';
import { departmentsData } from '../data/departments';
import { getLocalized } from '../utils/localize';
import '../styles/Programs.css';

const Programs = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('ar') ? 'ar' : 'en';
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const [openCategories, setOpenCategories] = useState([]);
  const [openSections, setOpenSections] = useState([]);

  const toggleCategory = (id) =>
    setOpenCategories((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );

  const toggleSection = (key) =>
    setOpenSections((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );

  return (
    <div className="programs">
      <PageBanner
        title={t('programs.banner.title')}
        description={t('programs.banner.description')}
      />

      <div className="programs__container">
        {/* Program Cards */}
        <section className="programs__cards-section">
          <SectionTitle
            title={t('programs.cardsTitle')}
            description={t('programs.cardsDescription')}
          />

          <div className="programs__cards">
            {departmentsData.map((program) => (
              <article className="programs__card" key={program.id}>
                <span className="programs__card-icon" aria-hidden="true">
                  <GraduationCap size={24} strokeWidth={1.75} />
                </span>
                <h2 className="programs__card-title">
                  {getLocalized(program.name, lang)}
                </h2>
                <p className="programs__card-description">
                  {getLocalized(program.description, lang)}
                </p>
                <Link to={`/departments/${program.id}`} className="programs__card-link">
                  <span>{t('programs.learnMore')}</span>
                  <Arrow size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Regulations */}
        <section className="programs__regulations">
          <SectionTitle
            title={t('programs.regulationsTitle')}
            description={t('programs.regulationsDescription')}
          />

          {academicRegulations.map((category) => {
            const categoryOpen = openCategories.includes(category.id);
            return (
              <section className="programs__section" key={category.id}>
                <h2 className="programs__category-title">
                  <button
                    type="button"
                    className={`programs__toggle${categoryOpen ? ' programs__toggle--open' : ''}`}
                    onClick={() => toggleCategory(category.id)}
                    aria-expanded={categoryOpen}
                    aria-controls={`sections-${category.id}`}
                  >
                    <span>
                      <span className="programs__category-name">{category.title[lang]}</span>
                      <span className="programs__category-description">
                        {category.description[lang]}
                      </span>
                    </span>
                    <ChevronDown
                      size={28}
                      strokeWidth={1.75}
                      className="programs__toggle-icon"
                      aria-hidden="true"
                    />
                  </button>
                </h2>

                {categoryOpen && (
                  <div className="programs__sections" id={`sections-${category.id}`}>
                    {category.sections.map((section) => {
                      const sectionKey = `${category.id}-${section.id}`;
                      const sectionOpen = openSections.includes(sectionKey);
                      return (
                        <div className="programs__item" key={section.id}>
                          <h3 className="programs__item-title">
                            <button
                              type="button"
                              className={`programs__item-toggle${sectionOpen ? ' programs__toggle--open' : ''}`}
                              onClick={() => toggleSection(sectionKey)}
                              aria-expanded={sectionOpen}
                              aria-controls={`content-${sectionKey}`}
                            >
                              <span>{section.title[lang]}</span>
                              <ChevronDown
                                size={20}
                                strokeWidth={1.75}
                                className="programs__toggle-icon"
                                aria-hidden="true"
                              />
                            </button>
                          </h3>
                          <div
                            className={`programs__panel${sectionOpen ? ' programs__panel--open' : ''}`}
                            id={`content-${sectionKey}`}
                          >
                            <div className="programs__panel-inner">
                              <p className="programs__content">{section.content[lang]}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </section>
      </div>
    </div>
  );
};

export default Programs;
