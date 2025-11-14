export function humanizeRelative(iso, prefix = "") {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return `${prefix}unknown`;
  const now = new Date();
  const ms = Math.max(0, now - d);

  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;
  const week = 7 * day;
  const month = 30 * day;
  const year = 365 * day;

  if (ms < day) return `${prefix}today`;
  if (ms < week) {
    const days = Math.floor(ms / day);
    return `${prefix}${days} day${days > 1 ? "s" : ""} ago`;
  }
  if (ms < month) {
    const w = Math.floor(ms / week);
    return `${prefix}${w} week${w > 1 ? "s" : ""} ago`;
  }
  if (ms < year) {
    const m = Math.floor(ms / month);
    return `${prefix}${m} month${m > 1 ? "s" : ""} ago`;
  }

  const years = ms / year;
  const whole = Math.floor(years);
  const remainder = years - whole;
  if (remainder >= 0.25 && remainder < 0.75) {
    return `${prefix}${whole} and a half year${whole === 1 ? "" : "s"} ago`;
  }
  const rounded = Math.round(years);
  return `${prefix}${rounded} year${rounded === 1 ? "" : "s"} ago`;
}

export function formatAbsolute(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "unknown";
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
