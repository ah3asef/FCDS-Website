import { useCallback, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  BookOpen,
  Mail,
  MapPin,
} from "lucide-react";
import Loading from "../components/Loading/Loading";
import ErrorState from "../components/ErrorState/ErrorState";
import EmptyState from "../components/EmptyState/EmptyState";
import useSimulatedAsyncData from "../hooks/useSimulatedAsyncData";
import { getLocalized } from "../utils/localize";
import { facultyMembers } from "../data/faculty";
import { departmentsData } from "../data/departments";
import "../styles/FacultyDetails.css";

function FacultyDetails() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const loadFaculty = useCallback(() => facultyMembers, []);

  const { status, error, retry } = useSimulatedAsyncData(loadFaculty);

  const member = useMemo(
    () => facultyMembers.find((m) => m.id === id),
    [id]
  );

  const departmentName = useMemo(() => {
    if (!member) return "";
    const department = departmentsData.find(
      (dept) => dept.id === member.departmentId
    );
    return department ? getLocalized(department.name, lang) : "";
  }, [member, lang]);

  return (
    <div className="faculty-details">
      {status === "loading" && <Loading />}

      {status === "error" && <ErrorState title={error?.message} onRetry={retry} />}

      {status === "success" && !member && (
        <EmptyState
          title={t("facultyDetails.notFound")}
          description={t("facultyDetails.notFoundDescription")}
        />
      )}

      {status === "success" && member && (
        <article className="faculty-details__article">
          <Link to="/faculty" className="faculty-details__back">
            <Arrow size={18} strokeWidth={2} aria-hidden="true" />
            {t("facultyDetails.backToFaculty")}
          </Link>

          <header className="faculty-details__header">
            <span className="faculty-details__avatar" aria-hidden="true">
              {getLocalized(member.name, lang).trim().charAt(0)}
            </span>
            <div className="faculty-details__identity">
              <h1 className="faculty-details__name">
                {getLocalized(member.name, lang)}
              </h1>
              <p className="faculty-details__title">
                {getLocalized(member.title, lang)}
              </p>
              {departmentName && (
                <p className="faculty-details__department">{departmentName}</p>
              )}
            </div>
          </header>

          <p className="faculty-details__bio">{getLocalized(member.bio, lang)}</p>

          <div className="faculty-details__info">
            <p className="faculty-details__info-item">
              <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
              {t("facultyDetails.email")}:{" "}
              <a href={`mailto:${member.email}`} className="faculty-details__email">
                {member.email}
              </a>
            </p>
            <p className="faculty-details__info-item">
              <MapPin size={18} strokeWidth={1.75} aria-hidden="true" />
              {t("facultyDetails.office")}: {getLocalized(member.office, lang)}
            </p>
          </div>

          <section className="faculty-details__section">
            <h2 className="faculty-details__section-title">
              <Briefcase size={20} strokeWidth={1.75} aria-hidden="true" />
              {t("facultyDetails.research")}
            </h2>
            <ul className="faculty-details__list">
              {(member.research?.[lang] || member.research?.en || []).map(
                (interest, index) => (
                  <li className="faculty-details__list-item" key={index}>
                    {interest}
                  </li>
                )
              )}
            </ul>
          </section>

          <section className="faculty-details__section">
            <h2 className="faculty-details__section-title">
              <BookOpen size={20} strokeWidth={1.75} aria-hidden="true" />
              {t("facultyDetails.courses")}
            </h2>
            <ul className="faculty-details__list">
              {(member.courses?.[lang] || member.courses?.en || []).map(
                (course, index) => (
                  <li className="faculty-details__list-item" key={index}>
                    {course}
                  </li>
                )
              )}
            </ul>
          </section>
        </article>
      )}
    </div>
  );
}

export default FacultyDetails;
