/* Release months for the shelf timeline.
   A book's month can be "September", "September 2026" or "2026-09". Without a year it is the latest such month up to
   today (in October 2026, "December" means December 2025), so the timeline stays in order across New Year. */

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "YYYY-MM", or "" when the text is not a month. */
export function monthKey(s: string | undefined, today = new Date()): string {
  s = String(s ?? "").trim();
  if (!s) return "";
  const iso = s.match(/^(\d{4})-(\d{1,2})$/);
  let y: number;
  let mi: number;
  if (iso) {
    y = +iso[1];
    mi = +iso[2] - 1;
  } else {
    const w = s.toLowerCase().split(/[\s,]+/);
    mi = MONTHS.map((n) => n.slice(0, 3).toLowerCase()).indexOf(w[0].slice(0, 3));
    if (mi < 0) return "";
    y = /^\d{4}$/.test(w[1] ?? "") ? +w[1] : mi > today.getMonth() ? today.getFullYear() - 1 : today.getFullYear();
  }
  return `${y}-${mi < 9 ? "0" : ""}${mi + 1}`;
}

export function nextMonthKey(key: string): string {
  let y = +key.slice(0, 4);
  let m = +key.slice(5) + 1;
  if (m > 12) {
    m = 1;
    y++;
  }
  return `${y}-${m < 10 ? "0" : ""}${m}`;
}

/** One stop on the timeline: "All months", then each month (empty months are shown greyed and skipped). */
export interface TimelineStop {
  /** "" for All, else "YYYY-MM" */
  k: string;
  /** "September 2026" — bubble and screen-reader text */
  name: string;
  /** label on wide screens ("September", "January ’26") */
  full: string;
  /** label on phones ("Sep") */
  s: string;
  /** number of books */
  n: number;
}

const MAX_MONTHS = 12;

/** Stops for a shelf whose books carry months, or null when none do. */
export function timelineStops(bookMonths: string[]): TimelineStop[] | null {
  const keys = [...new Set(bookMonths.filter(Boolean))].sort();
  if (!keys.length) return null;
  let run: string[] = [];
  for (let key = keys[0]; key <= keys[keys.length - 1]; key = nextMonthKey(key)) run.push(key);
  run = run.slice(-MAX_MONTHS); // the most recent 12 months at most (older books still show under All)
  const multiYear = run[0].slice(0, 4) !== run[run.length - 1].slice(0, 4);
  return [
    { k: "", name: "All months", full: "All", s: "All", n: bookMonths.length },
    ...run.map((key, j) => {
      const y = key.slice(0, 4);
      const mi = +key.slice(5) - 1;
      const yr = multiYear && (j === 0 || mi === 0) ? " ’" + y.slice(2) : "";
      return {
        k: key,
        name: `${MONTHS[mi]} ${y}`,
        full: MONTHS[mi] + yr,
        s: MONTHS[mi].slice(0, 3) + yr,
        n: bookMonths.filter((m) => m === key).length,
      };
    }),
  ];
}
