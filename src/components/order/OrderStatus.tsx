import { chip, META, norm, trackerSteps, type Order } from "@/lib/order-status";

/* The order status chip and progress tracker (were RKOrder.chip / RKOrder.tracker in public/books/order-status.js).
   They format dates on the visitor's clock, so render them in the browser only (orders live in localStorage). */

export function StatusChip({ order }: { order: Order }) {
  const c = chip(order);
  return <span className={"rk-status rk-status--" + c.tone}>{c.label}</span>;
}

export function OrderTracker({ order, big }: { order: Order; big?: boolean }) {
  return (
    <ol className={"rk-track rk-track--" + META[norm(order.status)].tone + (big ? " rk-track--big" : "")} aria-label="Order progress">
      {trackerSteps(order).map((s, i) => (
        <li key={i} className={s.state === "done" ? "is-done" : s.state === "now" ? "is-now" : ""} aria-current={s.state === "now" ? "step" : undefined}>
          <i></i>
          <b>{s.label}</b>
          {s.when && <span>{s.when}</span>}
        </li>
      ))}
    </ol>
  );
}
