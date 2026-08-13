import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, Mail } from "lucide-react";
import { getLocalized } from "../../utils/localize";
import "./FacultyCard.css";

function FacultyCard({ member, departmentName }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const fullName = getLocalized(member.name, lang);
  const initial = fullName.trim().charAt(0);

  return (
    <article className="faculty-card">
      <div className="faculty-card__header">
        <span className="faculty-card__avatar" aria-hidden="true">
          {initial}
        </span>
        <div className="faculty-card__identity">
          <h3 className="faculty-card__name">{fullName}</h3>
          <p className="faculty-card__title">{getLocalized(member.title, lang)}</p>
        </div>
      </div>

      {departmentName && (
        <p className="faculty-card__department">{departmentName}</p>
      )}

      <p className="faculty-card__email">
        <Mail size={16} aria-hidden="true" />
        {member.email}
      </p>

      <Link to={`/faculty/${member.id}`} className="faculty-card__link">
        <span>{t("faculty.viewProfile")}</span>
        <Arrow size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}

export default FacultyCard;
