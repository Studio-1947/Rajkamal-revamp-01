/* Order statuses, shared by My Account → Orders, the order details page and tracking (was public/books/order-status.js,
   window.RKOrder, which the static account page still loads). An order's `status` is one of:
   processing · packed · shipped · out · delivered · cancelled · returned ("transit", written by older checkouts, means
   shipped). trackerSteps(o) gives the progress steps; <OrderTracker> / <StatusChip> in components/order draw them.
   Dates are formatted on the visitor's clock and locale, so call these in the browser (orders live in localStorage). */

/** One book of an order, as checkout saves it (localStorage "rk-orders"). */
export interface OrderItem {
  id: string;
  qty?: number;
  price: number;
  /** % off the list price */
  disc?: number;
  /** cover path, relative to the account page ("../books/covers/<id>.jpg") */
  img?: string;
  title?: string;
}

/** An order saved in this browser (localStorage "rk-orders", newest first, at most 20). */
export interface Order {
  /** placed through this site's checkout (demo orders on the account page have `demo` instead) */
  local?: boolean;
  demo?: boolean;
  id: string;
  /** YYYY-MM-DD */
  date: string;
  eta: string;
  total: number;
  /** upi · card · cod */
  pay: string;
  status: string;
  addr?: string;
  items?: OrderItem[];
  awb?: string;
  deliveredOn?: string;
  closedOn?: string;
}

export type OrderStatus = "processing" | "packed" | "shipped" | "out" | "delivered" | "cancelled" | "returned";
export type StatusTone = "new" | "move" | "done" | "stop" | "back";

export const STEPS = ["processing", "packed", "shipped", "out", "delivered"] as const;

export const META: Record<OrderStatus, { label: string; step?: string; tone: StatusTone }> = {
  processing: { label: "Order placed", step: "Placed", tone: "new" },
  packed: { label: "Packed", step: "Packed", tone: "new" },
  shipped: { label: "In transit", step: "Shipped", tone: "move" },
  out: { label: "Out for delivery", step: "Out for delivery", tone: "move" },
  delivered: { label: "Delivered", step: "Delivered", tone: "done" },
  cancelled: { label: "Cancelled", tone: "stop" },
  returned: { label: "Returned · refunded", tone: "back" },
};

export const PAY: Record<string, string> = { upi: "UPI", card: "Credit / Debit Card", cod: "Cash on Delivery" };

export function norm(s: string | undefined): OrderStatus {
  return s === "transit" ? "shipped" : s && Object.prototype.hasOwnProperty.call(META, s) ? (s as OrderStatus) : "processing";
}

/** "5 Dec" (or "5 Dec 2026" when long); today when there is no date */
export function date(iso?: string, long?: boolean): string {
  const d = iso ? new Date(iso + "T00:00:00") : new Date();
  return d.toLocaleDateString("en-IN", long ? { day: "numeric", month: "short", year: "numeric" } : { day: "numeric", month: "short" });
}

/** the local date n days after iso (YYYY-MM-DD, not UTC) */
function plus(iso: string, n: number): string {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + n);
  const p = (v: number) => (v < 10 ? "0" : "") + v;
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}

/** ₹ in the Indian format, paise only when there are any */
export function money(n: number): string {
  return "₹" + (Math.round(n * 100) / 100).toLocaleString("en-IN", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

/** still on its way (not delivered, cancelled or returned) */
export function active(o: Order): boolean {
  const s = norm(o.status);
  return s !== "delivered" && s !== "cancelled" && s !== "returned";
}

/** one plain sentence about where the order is */
export function line(o: Order): string {
  const s = norm(o.status), eta = date(o.eta), paid = o.pay !== "cod";
  if (s === "processing") return "We're preparing your order · arriving by " + eta;
  if (s === "packed") return "Packed and waiting for the courier · arriving by " + eta;
  if (s === "shipped") return "On the way · arriving by " + eta;
  if (s === "out") return "Out for delivery — arriving today";
  if (s === "delivered") return "Delivered on " + date(o.deliveredOn || o.eta);
  if (s === "cancelled")
    return "Cancelled on " + date(o.closedOn || o.date) + (paid ? " · " + money(o.total) + " refunded to " + (PAY[o.pay] || "your payment method") : " · no payment was taken");
  return "Returned on " + date(o.closedOn || o.eta) + " · " + money(o.total) + " refunded";
}

/** A progress step: its name, its date ("" for none) and done / now / to come. */
export interface TrackerStep {
  label: string;
  when: string;
  state: "done" | "now" | "todo";
}

/** the steps of the progress tracker, with the dates each happened (or is expected) */
export function trackerSteps(o: Order): TrackerStep[] {
  const s = norm(o.status);
  const st = (label: string, when: string, k: 0 | 1 | 2): TrackerStep => ({ label, when, state: k === 1 ? "done" : k === 2 ? "now" : "todo" });
  if (s === "cancelled")
    return [
      st("Placed", date(o.date), 1),
      st("Cancelled", date(o.closedOn || o.date), 2),
      st(o.pay === "cod" ? "No payment taken" : "Refunded", o.pay === "cod" ? "" : date(o.closedOn || o.date), 2),
    ];
  if (s === "returned")
    return [
      st("Placed", date(o.date), 1),
      st("Delivered", date(o.deliveredOn || o.eta), 1),
      st("Returned", date(o.closedOn || o.eta), 2),
      st("Refunded", date(o.closedOn || o.eta), 2),
    ];
  const dates = [o.date, plus(o.date, 1), plus(o.date, 2), o.eta, o.deliveredOn || o.eta];
  const reached = (STEPS as readonly string[]).indexOf(s);
  return STEPS.map((k, i) =>
    st(
      META[k].step ?? "",
      i <= reached ? date(dates[i]) : i === STEPS.length - 1 ? "Expected " + date(o.eta) : "",
      i < reached || s === "delivered" ? 1 : i === reached ? 2 : 0,
    ),
  );
}

/** the status chip's tone and label */
export function chip(o: Order): { tone: StatusTone; label: string } {
  const m = META[norm(o.status)];
  return { tone: m.tone, label: m.label };
}

/** the orders saved in this browser (localStorage "rk-orders"); [] when there are none or it can't be read */
export function readOrders(): Order[] {
  try {
    const v = JSON.parse(localStorage.getItem("rk-orders") || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
