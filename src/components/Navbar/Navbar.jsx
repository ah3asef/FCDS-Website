import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Navbar.css";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";

function Navbar() {
  const { t } = useTranslation();

  const navLinkClass = ({ isActive }) =>
    `navbar__link ${isActive ? "navbar__link--active" : ""}`;

  return (
    <header className="navbar">
      <div className="navbar__container">
        <NavLink to="/" className="navbar__logo">
          FCDS
        </NavLink>

        <nav className="navbar__nav" aria-label={t("navbar.primaryNav", "Primary navigation")}>
          <NavLink to="/" className={navLinkClass}>
            {t("navbar.home")}
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            {t("navbar.about")}
          </NavLink>
          <NavLink to="/departments" className={navLinkClass}>
            {t("navbar.departments")}
          </NavLink>
          <NavLink to="/programs" className={navLinkClass}>
            {t("navbar.programs")}
          </NavLink>
          <NavLink to="/news" className={navLinkClass}>
            {t("navbar.news")}
          </NavLink>
          <NavLink to="/announcements" className={navLinkClass}>
            {t("navbar.announcements")}
          </NavLink>
          <NavLink to="/faculty" className={navLinkClass}>
            {t("navbar.faculty")}
          </NavLink>
          <NavLink to="/services" className={navLinkClass}>
            {t("navbar.services")}
          </NavLink>
          <NavLink to="/events" className={navLinkClass}>
            {t("navbar.events")}
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            {t("navbar.contact")}
          </NavLink>
        </nav>

        <div className="navbar__search">
          <input
            type="text"
            placeholder={t("navbar.search", "Search")}
            aria-label={t("navbar.search", "Search")}
          />
          <button type="button" className="button button--secondary">
            {t("navbar.searchButton", "Search")}
          </button>
        </div>

        <LanguageSwitcher />
      </div>
    </header>
  );
}

export default Navbar;
