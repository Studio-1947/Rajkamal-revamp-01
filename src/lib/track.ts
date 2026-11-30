import type { Order } from "./order-status";

/* Track your order (was public/track/track.js). Design preview: there's no courier feed, so a believable timeline is
   built from the number (or from the order's own dates when it belongs to one of your orders). */

export const STEPS = ["Order placed", "Packed", "Shipped", "Out for delivery", "Delivered"];
export const NOTES = ["We've received your order.", "Your books are packed and labelled.", "Handed to our logistics partner.", "With the delivery agent today.", "Delivered. Happy reading!"];
export const HELP = "Tracking data is sourced from our logistics partner. Updates may take a few minutes to reflect.";

/** the demo tracking number for each order */
export const awbOf = (o: Order) => "RKS" + String(o.id).replace(/\D/g, "").padStart(9, "0");

/** a date-only value (YYYY-MM-DD) is read as 10 am local time */
export const day = (s: string) => new Date(s + (s.length === 10 ? "T10:00:00" : ""));

/** "Mon, 5 Dec" (and ", 3:20 pm" with the time) */
export function fmtWhen(dt: Date, time?: boolean): string {
  return dt.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }) + (time ? ", " + dt.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }) : "");
}

export const inr = (n: number) => "₹" + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });

function hash(s: string): number {
  let h = 7;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

/** what the tracking card shows for one number */
export interface Tracking {
  awb: string;
  /** the order this number belongs to, when it is one of yours */
  order: Order | null;
  /** index in STEPS reached so far */
  stage: number;
  /** when each step happened (or is expected) */
  times: Date[];
}

/** the field's check: "" when the (already normalised) number is fine, otherwise the message */
export function awbProblem(v: string): string {
  return !v ? "Enter the AWB / tracking number from your shipping SMS or email." : /^[A-Z0-9-]{6,25}$/.test(v) ? "" : "That doesn't look like a tracking number — use letters and numbers only.";
}

export function track(awb: string, orders: Order[], now = new Date()): Tracking {
  const order = orders.filter((o) => awbOf(o) === awb)[0];
  let times: Date[], stage: number;
  if (order) {
    const placed = day(order.date), eta = day(order.eta || order.date);
    stage = order.status === "delivered" ? 4 : 2;
    times = [placed, new Date(+placed + 0.6 * 864e5), new Date(+placed + 1.4 * 864e5), new Date(+eta - 0.25 * 864e5), eta];
  } else {
    stage = 1 + (hash(awb) % 4); // anything from Packed to Delivered
    const start = new Date(+now - (stage + 1) * 864e5);
    times = STEPS.map((_, i) => new Date(+start + i * 864e5 + (i ? (hash(awb + i) % 300) * 6e4 : 0)));
  }
  return { awb, order: order ?? null, stage, times };
}
