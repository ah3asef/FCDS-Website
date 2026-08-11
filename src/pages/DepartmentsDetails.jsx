<<<<<<< HEAD
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { departmentsData } from '../data/departments';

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
      <div className="container py-5 text-center" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <h2 className="text-danger fw-bold mb-3">
          {lang === 'ar' ? 'البرنامج غير موجود' : 'Program Not Found'}
        </h2>
        <Link to="/departments" className="btn btn-primary rounded-pill px-4">
          {lang === 'ar' ? 'العودة للبرامج' : 'Back to Programs'}
        </Link>
      </div>
    );
  }

  const getLocalizedText = (field) => {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[lang] || field['ar'] || field['en'] || '';
  };

  return (
    <div className="container py-5" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Back Button */}
      <Link to="/departments" className="btn btn-outline-secondary btn-sm rounded-pill mb-4">
        {lang === 'ar' ? '← العودة إلى البرامج' : '← Back to Programs'}
      </Link>

      {/* Hero Header */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-5">
        <div className="row g-0 align-items-center">
          <div className="col-lg-6">
            <img
              src={department.image}
              alt={getLocalizedText(department.name)}
              className="img-fluid w-100 h-100"
              style={{ objectFit: 'cover', minHeight: '340px' }}
            />
          </div>
          <div className="col-lg-6 p-4 p-md-5">
            <h1 className="fw-bold text-primary mb-3">{getLocalizedText(department.name)}</h1>
            <p className="text-secondary lead fs-6 mb-4">{getLocalizedText(department.description)}</p>
            
            {department.head && (
              <div className="p-3 bg-light rounded-3 mb-3">
                <span className="text-muted d-block small">
                  {lang === 'ar' ? 'الإدارة الأكاديمية:' : 'Academic Management:'}
                </span>
                <strong className="text-dark fs-6">{getLocalizedText(department.head)}</strong>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Contact Information */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
            <h3 className="h5 fw-bold text-primary mb-4">
              {lang === 'ar' ? 'معلومات التواصل' : 'Contact Information'}
            </h3>
            <ul className="list-unstyled mb-0">
              {department.contact?.email && (
                <li className="mb-3 d-flex align-items-center">
                  <span className="me-2 ms-2"></span>
                  <span>{department.contact.email}</span>
                </li>
              )}
              {department.contact?.phone && (
                <li className="mb-3 d-flex align-items-center">
                  <span className="me-2 ms-2"></span>
                  <span>{department.contact.phone}</span>
                </li>
              )}
              {department.contact?.location && (
                <li className="d-flex align-items-center">
                  <span className="me-2 ms-2"></span>
                  <span>{getLocalizedText(department.contact.location)}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Program Objectives */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm rounded-4 p-4 h-100">
            <h3 className="h5 fw-bold text-primary mb-4">
              {lang === 'ar' ? `أهداف ${getLocalizedText(department.name)}` : 'Program Objectives'}
            </h3>
            {department.objectives?.[lang]?.length > 0 ? (
              <ul className="list-group list-group-flush rounded-3 overflow-hidden">
                {department.objectives[lang].map((obj, index) => (
                  <li key={index} className="list-group-item bg-light border-0 mb-2 rounded-3 p-3 d-flex align-items-start">
                    <span className="badge bg-primary text-white me-2 ms-2 rounded-circle p-2">
                      {index + 1}
                    </span>
                    <span className="text-dark fs-6 lh-base">{obj}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted small">
                {lang === 'ar' ? 'لا توجد أهداف مسجلة حالياً.' : 'No objectives listed currently.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepartmentsDetails;
=======
import { useParams } from "react-router-dom";

function DepartmentDetails() {
  const { name } = useParams();

  return (
    <div>
      <h1>Department Details</h1>
      <p>Department Name: {name}</p>
    </div>
  );
}

export default DepartmentDetails;
>>>>>>> 669b705 (add home,about,service feauture)
