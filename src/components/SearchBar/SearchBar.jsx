import { useTranslation } from "react-i18next";
import { Search } from "lucide-react";
import "./SearchBar.css";

function SearchBar({ value, onChange, placeholder }) {
  const { t } = useTranslation();

  return (
    <label className="search-bar">
      <span className="search-bar__icon" aria-hidden="true">
        <Search size={18} strokeWidth={1.75} />
      </span>
      <span className="sr-only">{t("filter.searchLabel")}</span>
      <input
        type="search"
        className="search-bar__input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder || t("filter.searchPlaceholder")}
      />
    </label>
  );
}

export default SearchBar;
