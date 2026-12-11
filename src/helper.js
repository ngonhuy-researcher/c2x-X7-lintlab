// Formatting helpers shared by the demo module.

export function toTitle(value) {
  const text = String(value ?? "").trim();
  if (text.length === 0) {
    return "";
  }
  return text[0].toUpperCase() + text.slice(1).toLowerCase();
}

export function repeat(value, count) {
  return Array.from({ length: count }, () => value).join(" ");
}
