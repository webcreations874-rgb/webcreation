export function toDDMMYYYY(val) {
  if (!val) return "";
  if (typeof val === "string") {
    const trimmed = val.trim();
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(trimmed)) return trimmed;
    if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
      const [y, m, d] = trimmed.slice(0, 10).split("-");
      return `${d}/${m}/${y}`;
    }
  }
  const date = new Date(val);
  if (!Number.isNaN(date.getTime())) {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }
  return String(val);
}

export function toISODate(val) {
  if (!val || typeof val !== "string") return val;
  const trimmed = val.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
  if (match) {
    const [, d, m, y] = match;
    return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
  }
  return trimmed;
}

export function toPickerDate(val) {
  if (!val || typeof val !== "string") return "";
  const trimmed = val.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
  if (match) {
    const [, d, m, y] = match;
    return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
  }
  return "";
}

export function formatDateDDMMYYYY(val) {
  if (!val) return "—";
  return toDDMMYYYY(val) || "—";
}

/**
 * Formats a 12-hour or 24-hour time string into "hh:mm AM/PM".
 */
export function formatTime12h(val) {
  if (!val || typeof val !== "string") return "";
  const trimmed = val.trim();
  if (!trimmed) return "";

  const match12 = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (match12) {
    const hour = Number.parseInt(match12[1], 10);
    const minute = Number.parseInt(match12[2], 10);
    if (hour >= 1 && hour <= 12 && minute >= 0 && minute <= 59) {
      return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${match12[3].toUpperCase()}`;
    }
  }

  const match24 = trimmed.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
  if (match24) {
    const hour24 = Number.parseInt(match24[1], 10);
    const minute = Number.parseInt(match24[2], 10);
    if (hour24 >= 0 && hour24 <= 23 && minute >= 0 && minute <= 59) {
      const meridiem = hour24 >= 12 ? "PM" : "AM";
      const hour12 = hour24 % 12 || 12;
      return `${String(hour12).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${meridiem}`;
    }
  }

  return trimmed;
}

/**
 * Converts a 12-hour or 24-hour time string to "HH:mm" for <input type="time">.
 */
export function toPickerTime(val) {
  if (!val || typeof val !== "string") return "";
  const trimmed = val.trim();

  const match24 = trimmed.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
  if (match24) {
    const hour24 = Number.parseInt(match24[1], 10);
    const minute = Number.parseInt(match24[2], 10);
    if (hour24 >= 0 && hour24 <= 23 && minute >= 0 && minute <= 59) {
      return `${String(hour24).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
    }
  }

  const match12 = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (match12) {
    const hour = Number.parseInt(match12[1], 10);
    const minute = Number.parseInt(match12[2], 10);
    const meridiem = match12[3].toUpperCase();
    if (hour >= 1 && hour <= 12 && minute >= 0 && minute <= 59) {
      const hour24 = meridiem === "AM" ? (hour === 12 ? 0 : hour) : (hour === 12 ? 12 : hour + 12);
      return `${String(hour24).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
    }
  }

  return "";
}
