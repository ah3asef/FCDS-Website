import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Footer.css";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__section">
          <h3>{t("footer.aboutTitle")}</h3>
          <p>{t("footer.aboutDescription")}</p>
        </div>

        <div className="footer__section">
          <h3>{t("footer.quickLinksTitle")}</h3>
          <nav aria-label={t("footer.quickLinksTitle")}>
            <Link to="/departments">{t("navbar.departments")}</Link>
            <Link to="/programs">{t("navbar.programs")}</Link>
            <Link to="/news">{t("navbar.news")}</Link>
            <Link to="/announcements">{t("navbar.announcements")}</Link>
            <Link to="/contact">{t("navbar.contact")}</Link>
          </nav>
        </div>

        <div className="footer__section">
          <h3>{t("footer.contactTitle")}</h3>
          <p>{t("footer.address")}</p>
          <p>{t("footer.phone")}</p>
          <p>{t("footer.email", { defaultValue: "fcds-dean@alexu.edu.eg" })}</p>
          <p>
            <a
              href="https://www.facebook.com/FCDS.AlexU"
              target="_blank"
              rel="noreferrer"
            >
              {t("footer.facebook")}
            </a>
            <br />
            <a
              href="https://www.youtube.com/@%D9%83%D9%84%D9%8A%D8%A9%D8%A7%D9%84%D8%AD%D8%A7%D8%B3%D8%A8%D8%A7%D8%AA%D9%88%D8%B9%D9%84%D9%88%D9%85%D8%A7%D9%84%D8%A8%D9%8A%D8%A7%D9%86%D8%A7%D8%AA-%D8%AC%D8%A7%D9%85%D8%B9"
              target="_blank"
              rel="noreferrer"
            >
              {t("footer.youtube")}
            </a>
          </p>
        </div>
      </div>

      <div className="footer__bottom">
        <p>{t("footer.copyright", { year: new Date().getFullYear() })}</p>
      </div>
    </footer>
  );
}

export default Footer;
