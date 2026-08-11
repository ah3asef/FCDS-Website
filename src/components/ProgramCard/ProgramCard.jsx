<<<<<<< HEAD
import React from 'react';

const ProgramCard = ({ program, lang = 'ar' }) => {
  return (
    <div className="card h-100 shadow-sm border-0 rounded-3 p-3">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="badge bg-light text-primary border border-primary px-2 py-1 rounded-pill small">
            {program.degree[lang]}
          </span>
          <small className="text-muted">
            ⏱️ {program.duration[lang]}
          </small>
        </div>

        <h3 className="card-title h5 text-dark fw-bold my-2">
          {program.name[lang]}
        </h3>

        <p className="text-muted small mb-3">
          🏢 <strong>{lang === 'ar' ? 'القسم:' : 'Dept:'}</strong> {program.department[lang]}
        </p>

        <p className="card-text text-secondary flex-grow-1 small">
          {program.description[lang]}
        </p>

        <div className="mt-3 pt-3 border-top">
          <h4 className="h6 fw-bold text-dark mb-2 small">
            {lang === 'ar' ? 'متطلبات القبول:' : 'Admission Requirements:'}
          </h4>
          <ul className="ps-3 mb-0 text-muted small">
            {program.requirements[lang].map((req, index) => (
              <li key={index} className="mb-1">{req}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProgramCard;
=======
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { getLocalized } from "../../utils/localize";
import "./ProgramCard.css";

function ProgramCard({ program }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <article className="program-card">
      <h3 className="program-card__title">{getLocalized(program.name, lang)}</h3>

      <p className="program-card__description">
        {getLocalized(program.description, lang)}
      </p>

      <Link to={`/programs/${program.id}`} className="program-card__link">
        <span>{t("home.programs.learnMore", { defaultValue: "Learn More" })}</span>
        <Arrow size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}

export default ProgramCard;
>>>>>>> 669b705 (add home,about,service feauture)
