<<<<<<< HEAD
import React from 'react';
import { useTranslation } from 'react-i18next';
import { academicRegulations } from '../data/academicRegulations';

const Programs = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('ar') ? 'ar' : 'en';

  return (
    <div className="container py-5" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header Section */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary mb-3">
          {lang === 'ar' ? 'اللوائح ونظام الدراسة' : 'Academic Regulations & Systems'}
        </h1>
        <p className="text-muted col-md-8 mx-auto lead fs-6">
          {lang === 'ar'
            ? 'دليلك الشامل للقواعد الأكاديمية، نظام التقييم، شروط التخرج، والدراسات العليا بالكلية.'
            : 'Your comprehensive guide to academic bylaws, grading systems, graduation requirements, and postgraduate studies.'}
        </p>
      </div>

      {/* Regulations Cards */}
      <div className="row g-4">
        {academicRegulations.map((category) => (
          <div key={category.id} className="col-12 mb-4">
            <div className="card border-0 shadow-sm rounded-4 p-4">
              <h2 className="h3 fw-bold text-primary mb-2">
                {category.title[lang]}
              </h2>
              <p className="text-muted mb-4">{category.description[lang]}</p>

              <div className="accordion accordion-flush" id={`accordion-${category.id}`}>
                {category.sections.map((section, idx) => (
                  <div className="accordion-item border rounded-3 mb-3 overflow-hidden" key={section.id}>
                    <h2 className="accordion-header" id={`heading-${section.id}`}>
                      <button
                        className="accordion-button collapsed fw-bold text-dark bg-light"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#collapse-${section.id}`}
                        aria-expanded="false"
                        aria-controls={`#collapse-${section.id}`}
                      >
                        {section.title[lang]}
                      </button>
                    </h2>
                    <div
                      id={`collapse-${section.id}`}
                      className="accordion-collapse collapse"
                      aria-labelledby={`heading-${section.id}`}
                      data-bs-parent={`#accordion-${category.id}`}
                    >
                      <div className="accordion-body text-secondary lh-lg">
                        {section.content[lang]}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Programs;
=======
import { useParams } from "react-router-dom";

function ProgramDetails() {
  const { name } = useParams();

  return (
    <div>
      <h1>Program Details</h1>
      <p>Program Name: {name}</p>
    </div>
  );
}

export default ProgramDetails;
>>>>>>> 669b705 (add home,about,service feauture)
