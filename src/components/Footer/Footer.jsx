import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Footer.css";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__section">
<<<<<<< HEAD
          <h3>Faculty of Computing and Data Science</h3>
          <p>
            fcds-dean@alexu.edu.eg
          </p>
        </div>

        <div className="footer__section social-links">
        
          <a
            href="https://www.facebook.com/FCDS.AlexU"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="social-link"
          >
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
              <path
                fill="currentColor"
                d="M13.5 22v-8h2.7l.4-3.1h-3.1V7.2c0-.9.3-1.5 1.6-1.5h1.7V2.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7v3.1h2.8v8h3.7Z"
              />
            </svg>
          </a>

          <a
            href="https://www.youtube.com/@%D9%83%D9%84%D9%8A%D8%A9%D8%A7%D9%84%D8%AD%D8%A7%D8%B3%D8%A8%D8%A7%D8%AA%D9%88%D8%B9%D9%84%D9%88%D9%85%D8%A7%D9%84%D8%A8%D9%8A%D8%A7%D9%86%D8%A7%D8%AA-%D8%AC%D8%A7%D9%85%D8%B9"
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
            className="social-link"
          >
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
              <path
                fill="currentColor"
                d="M21.6 7.3a2.9 2.9 0 0 0-2.1-2.1C17.8 4.8 12 4.8 12 4.8s-5.8 0-7.5.4A2.9 2.9 0 0 0 2.4 7.3 30.2 30.2 0 0 0 2 12a30.2 30.2 0 0 0 .4 4.7 2.9 2.9 0 0 0 2.1 2.1c1.7.4 7.5.4 7.5.4s5.8 0 7.5-.4a2.9 2.9 0 0 0 2.1-2.1A30.2 30.2 0 0 0 22 12a30.2 30.2 0 0 0-.4-4.7ZM10 15.5v-7l6 3.5-6 3.5Z"
              />
            </svg>
          </a>
=======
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
>>>>>>> 669b705 (add home,about,service feauture)
        </div>
      </div>

      <div className="footer__bottom">
        <p>{t("footer.copyright", { year: new Date().getFullYear() })}</p>
      </div>
    </footer>
  );
}

export default Footer;
