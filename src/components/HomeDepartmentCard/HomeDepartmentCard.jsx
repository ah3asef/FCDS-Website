import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Cpu,
  GraduationCap,
  HeartPulse,
  Radio,
  ShieldCheck,
} from "lucide-react";
import "./HomeDepartmentCard.css";

const departmentIcons = {
  "computing-data-sciences": BrainCircuit,
  "business-analytics": BarChart3,
  "intelligent-systems": Cpu,
  "media-analytics": Radio,
  "healthcare-data-analytics-informatics": HeartPulse,
  "cyber-security": ShieldCheck,
};

function HomeDepartmentCard({ department }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const Icon = departmentIcons[department.id] || GraduationCap;

  const getLocalizedText = (field) => {
    if (!field) return "";
    if (typeof field === "string") return field;
    return field[lang] || field.ar || field.en || "";
  };

  return (
    <article className="home-department-card">
      <span className="home-department-card__icon" aria-hidden="true">
        <Icon size={24} strokeWidth={1.75} />
      </span>

      <h3 className="home-department-card__title">
        {getLocalizedText(department.name)}
      </h3>

      <p className="home-department-card__description">
        {getLocalizedText(department.description)}
      </p>

      <Link to={`/departments/${department.id}`} className="home-department-card__link">
        <span>{t("home.departments.viewDetails")}</span>
        <Arrow size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}

export default HomeDepartmentCard;
