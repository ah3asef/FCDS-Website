import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown } from 'lucide-react';
import { academicRegulations } from '../data/academicRegulations';
import '../styles/Programs.css';

const Programs = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('ar') ? 'ar' : 'en';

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
    <div className="programs" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="programs__container">
        {/* Header */}
        <header className="programs__header">
          <h1 className="programs__title">
            {lang === 'ar' ? 'اللوائح ونظام الدراسة' : 'Academic Regulations & Systems'}
          </h1>
          <p className="programs__intro">
            {lang === 'ar'
              ? 'دليلك الشامل للقواعد الأكاديمية، نظام التقييم، شروط التخرج، والدراسات العليا بالكلية.'
              : 'Your comprehensive guide to academic bylaws, grading systems, graduation requirements, and postgraduate studies.'}
          </p>
        </header>

        {/* Categories */}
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
      </div>
    </div>
  );
};

export default Programs;
