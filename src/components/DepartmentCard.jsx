import React from 'react';
import { Link } from 'react-router-dom';

const DepartmentCard = ({ department, lang }) => {
  const getLocalizedText = (field) => {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[lang] || field['ar'] || field['en'] || '';
  };

  return (
    <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden d-flex flex-column w-100">
      {/* حاوية الصورة بنسبة أبعاد متناسقة 16:9 */}
      <div 
        className="w-100 overflow-hidden bg-light" 
        style={{ aspectRatio: '16 / 9' }}
      >
        <img
          src={department.image}
          alt={getLocalizedText(department.name)}
          className="w-100 h-100"
          style={{ 
            objectFit: 'cover', 
            objectPosition: 'center',
            display: 'block' 
          }}
        />
      </div>

      {/* محتوى الكارت */}
      <div className="card-body p-4 d-flex flex-column flex-grow-1">
        <h3 className="h5 fw-bold text-primary mb-2">
          {getLocalizedText(department.name)}
        </h3>

        <p className="card-text text-muted small mb-4 flex-grow-1 lh-base">
          {getLocalizedText(department.description)}
        </p>

        {/* زر التفاصيل */}
        <Link
          to={`/departments/${department.id}`}
          className="btn btn-outline-primary rounded-pill w-100 mt-auto fw-medium"
        >
          {lang === 'ar' ? 'عرض التفاصيل الأكاديمية' : 'View Details'}
        </Link>
      </div>
    </div>
  );
};

export default DepartmentCard;