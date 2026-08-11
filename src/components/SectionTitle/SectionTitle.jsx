import "./SectionTitle.css";
function SectionTitle({ title, description }) {
  return (
    <div className="section-title">
      <h2 className="section-title__heading">
        {title}
      </h2>

      {description && (
        <p className="section-title__description">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;