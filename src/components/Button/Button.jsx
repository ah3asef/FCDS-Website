import "./Button.css";

function Button({
  children,
  onClick,
  type = "button",
  variant = "primary", //Default Mode is Primary
  disabled = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`button button--${variant}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;