import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight, BookOpen, GraduationCap } from 'lucide-react';
import { departmentsData } from '../data/departments';
import { getLocalized } from '../utils/localize';
import '../styles/DepartmentsDetails.css';

const DepartmentsDetails = () => {
  const { name } = useParams();
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('ar') ? 'ar' : 'en';
  const Arrow = lang === 'ar' ? ArrowRight : ArrowLeft;

  const normalizedParam = name?.toLowerCase().replace(/\s+/g, '-');

  const department = departmentsData.find(
    (dept) =>
      dept.id.toLowerCase() === normalizedParam ||
      dept.name?.en?.toLowerCase() === name?.toLowerCase() ||
      dept.name?.ar === name
  );

  if (!department) {
    return (
      <div className="department-details" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <div className="department-details__container">
          <div className="department-details__not-found">
            <h2 className="department-details__not-found-title">
              {t('departmentDetails.notFound')}
            </h2>
            <p className="department-details__not-found-description">
              {t('departmentDetails.notFoundDescription')}
            </p>
            <Link to="/" className="department-details__button">
              {lang === 'ar' ? 'العودة الى الصفحة الرئيسية' : 'Back to Home'}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="department-details" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="department-details__container">
        {/* Back Button */}
        <Link to="/departments" className="department-details__back">
          <Arrow size={18} strokeWidth={2} aria-hidden="true" />
          {t('departmentDetails.backToDepartments')}
        </Link>

        {/* Hero Header */}
        <header className="department-details__hero">
          <div className="department-details__hero-image">
            {department.image ? (
              <img
                src={department.image}
                alt={getLocalized(department.name, lang)}
                loading="lazy"
              />
            ) : (
              <div className="department-details__hero-placeholder" aria-hidden="true">
                <GraduationCap size={56} strokeWidth={1.5} />
              </div>
            )}
          </div>
          <h1 className="department-details__hero-title">
            {getLocalized(department.name, lang)}
          </h1>
          <p className="department-details__hero-description">
            {getLocalized(department.description, lang)}
          </p>
        </header>

        {/* Program Objectives */}
        <section className="department-details__objectives">
          <h3 className="department-details__objectives-title">
            {t('departmentDetails.objectives')}
          </h3>
          {department.objectives?.[lang]?.length > 0 ? (
            <ol className="department-details__objectives-list">
              {department.objectives[lang].map((objective, index) => (
                <li className="department-details__objective" key={index}>
                  <span className="department-details__objective-number" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="department-details__objective-text">{objective}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="department-details__empty">
              {t('departmentDetails.noObjectives')}
            </p>
          )}
        </section>

        {/* Courses */}
        <section className="department-details__courses">
          <h3 className="department-details__courses-title">
            {t('departmentDetails.courses')}
          </h3>
          {department.importantCourses?.[lang]?.length > 0 ? (
            <ul className="department-details__courses-grid">
              {department.importantCourses[lang].map((course, index) => (
                <li className="department-details__course-card" key={index}>
                  <span className="department-details__course-icon" aria-hidden="true">
                    <BookOpen size={20} strokeWidth={1.75} />
                  </span>
                  <span className="department-details__course-name">{course}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="department-details__empty">
              {t('departmentDetails.noCourses')}
            </p>
          )}
        </section>
      </div>
    </div>
  );
};

export default DepartmentsDetails;
