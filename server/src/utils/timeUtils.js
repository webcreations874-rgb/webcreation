/**
 * Parses a 12-hour ("hh:mm AM/PM") or 24-hour ("HH:mm") time string into normalized "hh:mm AM/PM".
 * Returns null if the input is non-empty and invalid, or "" if empty.
 */
export function normalizeTimeInput(value) {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return "";

  const match12 = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (match12) {
    const hour = Number.parseInt(match12[1], 10);
    const minute = Number.parseInt(match12[2], 10);
    if (hour < 1 || hour > 12 || minute < 0 || minute > 59) return null;
    return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${match12[3].toUpperCase()}`;
  }

  const match24 = trimmed.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
  if (match24) {
    const hour24 = Number.parseInt(match24[1], 10);
    const minute = Number.parseInt(match24[2], 10);
    if (hour24 < 0 || hour24 > 23 || minute < 0 || minute > 59) return null;
    const meridiem = hour24 >= 12 ? "PM" : "AM";
    const hour12 = hour24 % 12 || 12;
    return `${String(hour12).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${meridiem}`;
  }

  return null;
}

export function isValidTimeInput(value) {
  if (value === undefined || value === null || String(value).trim() === "") return true;
  return normalizeTimeInput(value) !== null;
}
