const monthLabels = ["Yan", "Fev", "Mar", "Apr", "May", "İyn", "İyl", "Avq", "Sen", "Okt", "Noy", "Dek"];

export function parseIsoDate(value) {
  if (!value || typeof value !== "string") return null;
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}

export function toIsoDate(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "";
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function formatDateLabel(value) {
  const date = value instanceof Date ? value : parseIsoDate(value);
  if (!date) return "";
  return `${String(date.getDate()).padStart(2, "0")} ${monthLabels[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatMonthYear(date) {
  return `${monthLabels[date.getMonth()]} ${date.getFullYear()}`;
}

export function getMonthMatrix(viewDate) {
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const firstWeekday = (firstDay.getDay() + 6) % 7;
  const startDate = new Date(year, month, 1 - firstWeekday);

  return Array.from({ length: 42 }, (_, index) => {
    const current = new Date(startDate);
    current.setDate(startDate.getDate() + index);
    return current;
  });
}

export function addMonths(date, amount) {
  const next = new Date(date);
  next.setMonth(next.getMonth() + amount);
  return next;
}

export function isSameDay(left, right) {
  if (!left || !right) return false;
  return left.getFullYear() === right.getFullYear() && left.getMonth() === right.getMonth() && left.getDate() === right.getDate();
}

export function isWithinRange(date, start, end) {
  if (!date || !start || !end) return false;
  const current = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const first = new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime();
  const last = new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime();
  return current >= Math.min(first, last) && current <= Math.max(first, last);
}

export function compareIsoDates(left, right) {
  return String(left ?? "").localeCompare(String(right ?? ""));
}

export const calendarWeekdays = ["B.e", "Ç.a", "Ç", "C.a", "C", "Ş", "B"];
