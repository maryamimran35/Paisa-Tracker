const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function formatPKR(amount: number): string {
  return `Rs ${amount.toLocaleString("en-US")}`;
}

// "2026-11-21" -> "21 Nov 2026"
export function formatDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return `${d} ${MONTHS[m - 1].slice(0, 3)} ${y}`;
}

// Dates are stored in the database as UTC midnight, so we format them in UTC.
export function isoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function formatDateObj(date: Date): string {
  return formatDate(isoDay(date));
}

export function monthKey(date: string): string {
  return date.slice(0, 7);
}

export function currentMonth(): string {
  return new Date().toISOString().slice(0, 7);
}

export function monthLabel(key: string): string {
  const [y, m] = key.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

// "2026-11-21" -> "21 Nov"
export function shortDate(date: string): string {
  const [, m, d] = date.split("-").map(Number);
  return `${d} ${MONTHS[m - 1].slice(0, 3)}`;
}
