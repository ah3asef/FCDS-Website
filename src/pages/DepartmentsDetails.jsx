import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight, BookOpen, GraduationCap } from 'lucide-react';
import { departmentsData } from '../data/departments';
import '../styles/DepartmentsDetails.css';

const DepartmentsDetails = () => {
  const { name } = useParams();
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('ar') ? 'ar' : 'en';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [name]);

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
              {lang === 'ar' ? 'القسم غير موجود' : 'Department Not Found'}
            </h2>
            <Link to="/departments" className="department-details__button">
              {lang === 'ar' ? 'العودة الى الصفحة الرئيسية' : 'Back to Home'}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const getLocalizedText = (field) => {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[lang] || field['ar'] || field['en'] || '';
  };

  return (
    <div className="department-details" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="department-details__container">
        {/* Back Button */}
        <Link to="/" className="department-details__back">
          {lang === 'ar' ? (
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          ) : (
            <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
          )}
          {lang === 'ar' ? 'العودة الى الصفحة الرئيسية' : 'Back to Home'}
        </Link>

        {/* Hero Header */}
        <header className="department-details__hero">
          <div className="department-details__hero-image">
            {department.image ? (
              <img
                src={department.image}
                alt={getLocalizedText(department.name)}
                loading="lazy"
              />
            ) : (
              <div className="department-details__hero-placeholder" aria-hidden="true">
                <GraduationCap size={56} strokeWidth={1.5} />
              </div>
            )}
          </div>
          <h1 className="department-details__hero-title">
            {getLocalizedText(department.name)}
          </h1>
          <p className="department-details__hero-description">
            {getLocalizedText(department.description)}
          </p>
        </header>

        {/* Program Objectives */}
        <section className="department-details__objectives">
          <h3 className="department-details__objectives-title">
            {lang === 'ar' ? `أهداف ${getLocalizedText(department.name)}` : 'Program Objectives'}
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
              {lang === 'ar' ? 'لا توجد أهداف مسجلة حالياً.' : 'No objectives listed currently.'}
            </p>
          )}
        </section>

        {/* Courses */}
        <section className="department-details__courses">
          <h3 className="department-details__courses-title">
            {lang === 'ar' ? 'المقررات الدراسية' : 'Courses'}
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
              {lang === 'ar' ? 'لا توجد مقررات متاحة حالياً.' : 'No courses available yet.'}
            </p>
          )}
        </section>
      </div>
    </div>
  );
};

export default DepartmentsDetails;
