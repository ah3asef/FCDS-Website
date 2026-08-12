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

      <Link to="/programs" className="program-card__link">
        <span>{t("home.programs.learnMore", { defaultValue: "Learn More" })}</span>
        <Arrow size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}

export default ProgramCard;

