export interface Month {
  name: string;
  amount: string;
  ready: string;
  /** Empty places before the first day, with Monday first. */
  gap: number;
  days: number[];
}

/** `month` is 1 to 12. The first of the month is the day the goal is ready. */
export function monthSheet(name: string, year: number, month: number, amount: string): Month {
  const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const length = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return { name, amount, ready: `1 ${name}`, gap: (first + 6) % 7, days: Array.from({ length }, (_, i) => i + 1) };
}

/** The design's goal is ready in 2027: 1 June with ₹900 put in, one month sooner with ₹4,500. */
export const sheets = [monthSheet('June', 2027, 6, '₹900'), monthSheet('May', 2027, 5, '₹4,500')];
