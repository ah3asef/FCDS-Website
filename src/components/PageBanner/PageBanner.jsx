import "./PageBanner.css";

function PageBanner({ title, description }) {
  return (
    <section className="page-banner">
      <div className="page-banner__container">
        <h1 className="page-banner__title">{title}</h1>
        {description && <p className="page-banner__description">{description}</p>}
      </div>
    </section>
  );
}

export default PageBanner;
