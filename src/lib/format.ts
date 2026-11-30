/** ₹ price in the Indian format, with paise only when there are any ("₹319.20", "₹1,196"). */
export function formatPrice(n: number): string {
  return (
    "₹" +
    (Math.round(n * 100) / 100).toLocaleString("en-IN", {
      minimumFractionDigits: n % 1 ? 2 : 0,
      maximumFractionDigits: 2,
    })
  );
}

/** Split a name over exactly two lines of similar length, so all the collection tiles match. */
export function twoLines(name: string): [string, string] {
  const w = name.trim().split(/\s+/);
  if (w.length < 2) return [name, " "];
  let best = 1;
  let diff = Infinity;
  for (let i = 1; i < w.length; i++) {
    const d = Math.abs(w.slice(0, i).join(" ").length - w.slice(i).join(" ").length);
    if (d < diff) {
      diff = d;
      best = i;
    }
  }
  return [w.slice(0, best).join(" "), w.slice(best).join(" ")];
}
