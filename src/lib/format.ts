/**
 * Format an ISO date string (YYYY-MM-DD) into UK date format DD/MM/YYYY.
 */
export function formatUkDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("T")[0].split("-");
  if (!year || !month || !day) return isoDate;
  return `${day.padStart(2, "0")}/${month.padStart(2, "0")}/${year}`;
}

/**
 * Format an ISO date string into British English readable date, e.g. "15 December 2026".
 */
export function formatUkLongDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
