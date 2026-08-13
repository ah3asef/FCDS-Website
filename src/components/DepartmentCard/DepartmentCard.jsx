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
import { getLocalized } from "../../utils/localize";
import "./DepartmentCard.css";

const departmentIcons = {
  "computing-data-sciences": BrainCircuit,
  "business-analytics": BarChart3,
  "intelligent-systems": Cpu,
  "media-analytics": Radio,
  "healthcare-data-analytics-informatics": HeartPulse,
  "cyber-security": ShieldCheck,
};

function DepartmentCard({ department }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const Icon = departmentIcons[department.id] || GraduationCap;

  return (
    <article className="department-card">
      <span className="department-card__icon" aria-hidden="true">
        <Icon size={24} strokeWidth={1.75} />
      </span>

      <h3 className="department-card__title">
        {getLocalized(department.name, lang)}
      </h3>

      <p className="department-card__description">
        {getLocalized(department.description, lang)}
      </p>

      <Link
        to={`/departments/${department.id}`}
        className="department-card__link"
      >
        <span>{t("departments.viewDetails")}</span>
        <Arrow size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}

export default DepartmentCard;
