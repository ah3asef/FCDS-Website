import "./Filter.css";

function Filter({ label, value, onChange, options }) {
  return (
    <label className="filter">
      <span className="filter__label sr-only">{label}</span>
      <select
        className="filter__select"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={label}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default Filter;
