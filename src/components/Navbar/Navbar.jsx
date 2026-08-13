import { NavLink, Link, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { GraduationCap, Menu, X } from "lucide-react";
import "./Navbar.css";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import { departmentsData } from "../../data/departments";

function Navbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const dropdownRef = useRef(null);
  const toggleRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(location.pathname);
  const [canHover] = useState(() => window.matchMedia("(hover: hover)").matches);

  if (location.pathname !== prevPathname) {
    setPrevPathname(location.pathname);
    setMobileOpen(false);
  }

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

  const closeMobileMenu = () => setMobileOpen(false);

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
      if (event.key === "Escape") {
        closeDropdown();
        closeMobileMenu();
        if (isOpen && toggleRef.current) {
          toggleRef.current.focus();
        }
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
        <NavLink to="/" className="navbar__logo" onClick={closeMobileMenu}>
          <span className="navbar__logo-icon" aria-hidden="true">
            <GraduationCap size={22} strokeWidth={1.75} />
          </span>
          <span className="navbar__logo-text">
            FCDS
            <span className="navbar__logo-sub">Computers &amp; Data Science</span>
          </span>
        </NavLink>

        <button
          type="button"
          className="navbar__hamburger"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="navbar-nav"
          aria-label={mobileOpen ? t("navbar.closeMenu") : t("navbar.openMenu")}
        >
          {mobileOpen ? (
            <X size={24} aria-hidden="true" />
          ) : (
            <Menu size={24} aria-hidden="true" />
          )}
        </button>

        <nav
          id="navbar-nav"
          className={`navbar__nav${mobileOpen ? " navbar__nav--open" : ""}`}
          aria-label={t("navbar.primaryNav")}
        >
          <NavLink to="/" className={navLinkClass} onClick={closeMobileMenu}>
            {t("navbar.home")}
          </NavLink>
          <NavLink to="/about" className={navLinkClass} onClick={closeMobileMenu}>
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
              {t("navbar.departments")}
              <span className="navbar__chevron" aria-hidden="true" />
            </button>

            <ul id="navbar-departments-menu" className="navbar__dropdown-menu">
              {departmentsData.map((department) => (
                <li key={department.id} className="navbar__dropdown-item">
                  <Link
                    to={`/departments/${department.id}`}
                    className="navbar__dropdown-link"
                    onClick={() => {
                      closeDropdown();
                      closeMobileMenu();
                    }}
                  >
                    {getLocalizedText(department.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <NavLink to="/programs" className={navLinkClass} onClick={closeMobileMenu}>
            {t("navbar.programs")}
          </NavLink>
          <NavLink to="/news" className={navLinkClass} onClick={closeMobileMenu}>
            {t("navbar.news")}
          </NavLink>
          <NavLink
            to="/announcements"
            className={navLinkClass}
            onClick={closeMobileMenu}
          >
            {t("navbar.announcements")}
          </NavLink>
          <NavLink to="/faculty" className={navLinkClass} onClick={closeMobileMenu}>
            {t("navbar.faculty")}
          </NavLink>
          <NavLink to="/services" className={navLinkClass} onClick={closeMobileMenu}>
            {t("navbar.services")}
          </NavLink>
          <NavLink to="/events" className={navLinkClass} onClick={closeMobileMenu}>
            {t("navbar.events")}
          </NavLink>
          <NavLink to="/contact" className={navLinkClass} onClick={closeMobileMenu}>
            {t("navbar.contact")}
          </NavLink>
        </nav>

        <LanguageSwitcher />
      </div>
    </header>
  );
}

export default Navbar;
