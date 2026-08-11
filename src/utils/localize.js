export function getLocalized(field, language) {
  if (field == null) return "";

  if (typeof field === "string") return field;

  return field[language] || field.en || "";
}
