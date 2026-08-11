<<<<<<< HEAD
import { NavLink, Link, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "./Navbar.css";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import { departmentsData } from "../../data/departments";

function Navbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const dropdownRef = useRef(null);
  const toggleRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [canHover] = useState(() => window.matchMedia("(hover: hover)").matches);

  const lang = i18n.language?.startsWith("ar") ? "ar" : "en";
  const isDepartmentsActive = location.pathname.startsWith("/departments");

  const getLocalizedText = (field) => {
    if (!field) return "";
    if (typeof field === "string") return field;
    return field[lang] || field["ar"] || field["en"] || "";
  };

  const openDropdown = () => setIsOpen(true);
  const closeDropdown = () => setIsOpen(false);
  const toggleDropdown = () => setIsOpen((prev) => !prev);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        closeDropdown();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && isOpen) {
        closeDropdown();
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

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
          <div
            ref={dropdownRef}
            className={`navbar__dropdown ${isOpen ? "navbar__dropdown--open" : ""}`}
            onMouseEnter={canHover ? openDropdown : undefined}
            onMouseLeave={canHover ? closeDropdown : undefined}
          >
            <button
              ref={toggleRef}
              type="button"
              className={`navbar__link navbar__dropdown-toggle ${
                isDepartmentsActive ? "navbar__link--active" : ""
              }`}
              onClick={toggleDropdown}
              aria-haspopup="menu"
              aria-expanded={isOpen}
              aria-controls="navbar-departments-menu"
            >
              {lang === "ar" ? "الاقسام" : "Departments"}
              <span className="navbar__chevron" aria-hidden="true" />
            </button>

            <ul id="navbar-departments-menu" className="navbar__dropdown-menu">
              {departmentsData.map((department) => (
                <li key={department.id} className="navbar__dropdown-item">
                  <Link
                    to={`/departments/${department.id}`}
                    className="navbar__dropdown-link"
                    onClick={closeDropdown}
                  >
                    {getLocalizedText(department.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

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
=======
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
>>>>>>> 669b705 (add home,about,service feauture)
