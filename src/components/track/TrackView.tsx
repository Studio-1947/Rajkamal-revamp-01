"use client";

import { useEffect, useRef, useState, type FormEvent, type RefObject } from "react";
import { parse } from "@/lib/checkout";
import { useStored } from "@/lib/hooks/useStored";
import type { Order } from "@/lib/order-status";
import { awbOf, awbProblem, day, fmtWhen, HELP, inr, NOTES, STEPS, track, type Tracking } from "@/lib/track";

/* Track your order (was public/track/track.js): one "AWB / Tracking Number" field and the help text, as on
   rajkamalprakashan.com/track. ?awb=<number> tracks it straight away (and the URL keeps the last number tracked).
   "Your recent orders" lists the orders saved in this browser (localStorage "rk-orders", unless signed out:
   "rk-signed-in" false), read after hydration; the server renders the sign-in prompt in its place, as for a visitor
   with no orders. The field is uncontrolled, so the site's form rules (src/components/site/forms) keep upper-casing / filtering what is typed. */

function ordersFrom(signedRaw: string | null, ordersRaw: string | null): Order[] {
  if (parse<boolean>(signedRaw, true) === false) return [];
  const v = parse<unknown>(ordersRaw, []);
  return Array.isArray(v) ? v : [];
}
/** read now (not from the last render), so a ?awb= tracked right after hydration sees your orders */
const currentOrders = () => {
  const get = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
  return ordersFrom(get("rk-signed-in"), get("rk-orders"));
};

export function TrackView() {
  const stored = useStored(["local:rk-signed-in", "local:rk-orders"]);
  const orders = stored ? ordersFrom(stored[0], stored[1]) : [];
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const [bad, setBad] = useState(false);
  const [msg, setMsg] = useState(HELP);
  const [invalid, setInvalid] = useState<"true" | "false" | undefined>(undefined);
  /* n: which tracking this is, so a new one starts with fresh covers */
  const [result, setResult] = useState<(Tracking & { n: number }) | null>(null);

  /* a new result scrolls into view */
  useEffect(() => {
    if (result) cardRef.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
  }, [result]);

  /* ?awb= from a link (the order page's "Track shipment") */
  const preDone = useRef(false);
  useEffect(() => {
    if (preDone.current) return;
    preDone.current = true;
    const pre = new URLSearchParams(location.search).get("awb");
    if (pre && inputRef.current && formRef.current) {
      inputRef.current.value = pre;
      formRef.current.requestSubmit();
    }
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = inputRef.current!;
    const v = input.value.trim().toUpperCase().replace(/\s+/g, "");
    const problem = awbProblem(v);
    setBad(!!problem);
    setInvalid(problem ? "true" : "false");
    setMsg(problem || HELP);
    if (problem) {
      input.focus();
      setResult(null);
      return;
    }
    input.value = v;
    setResult((cur) => ({ ...track(v, currentOrders()), n: (cur?.n ?? 0) + 1 }));
    try {
      history.replaceState(null, "", "?awb=" + encodeURIComponent(v));
    } catch {}
  };

  const trackThis = (awb: string) => {
    if (!inputRef.current || !formRef.current) return;
    inputRef.current.value = awb;
    formRef.current.requestSubmit();
  };

  return (
    <div className="hp-wrap tr-wrap">
      <header className="tr-head"><p className="bk-eyebrow">Live Shipment Updates</p><h1 className="bk-title">Track Your Order</h1></header>
      <form
        className={"tr-form" + (bad ? " is-bad" : "")}
        id="trForm"
        noValidate
        ref={formRef}
        onSubmit={submit}
        onInput={() => {
          if (bad) {
            setBad(false);
            setMsg(HELP);
          }
        }}
      >
        <label htmlFor="trAwb">AWB / Tracking Number</label>
        <div className="tr-row">
          <input
            id="trAwb" name="awb" type="text" autoComplete="off" spellCheck={false} placeholder="e.g. RKS071829304" aria-describedby="trMsg"
            autoCapitalize="characters" aria-invalid={invalid} ref={inputRef}
          />
          <button type="submit">Track</button>
        </div>
        <p className="tr-msg" id="trMsg">{msg}</p>
      </form>
      <div id="trResult" aria-live="polite">{result && <TrackCard key={result.n} t={result} cardRef={cardRef} />}</div>
      {orders.length ? (
        <section className="tr-orders">
          <h2>Your recent orders</h2>
          <ul>
            {orders.slice(0, 4).map((o, i) => {
              const n = (o.items || []).reduce((s, it) => s + (it.qty || 1), 0);
              return (
                <li key={i}>
                  <span><b>{"#" + o.id}</b><i>{fmtWhen(day(o.date)) + " · " + n + (n === 1 ? " book" : " books") + " · " + inr(o.total)}</i></span>
                  <button type="button" data-awb={awbOf(o)} onClick={() => trackThis(awbOf(o))}>Track</button>
                </li>
              );
            })}
          </ul>
        </section>
      ) : (
        <p className="tr-signin">Ordered while signed in? <a href={"/auth/login/?next=" + encodeURIComponent("../../track/")}>Sign in</a> to track your orders in one tap.</p>
      )}
      <section className="tr-help">
        <h2>Need help with a delivery?</h2>
        <div className="tr-help__row">
          <a className="tr-help__card" href="https://wa.me/" target="_blank" rel="noopener noreferrer"><b>WhatsApp Helpline</b><span>Chat with us about your order</span></a>
          <a className="tr-help__card" href="/report-issue/"><b>Report an Issue</b><span>Damaged, missing or late? Tell us</span></a>
          <a className="tr-help__card" href="/account/?tab=orders"><b>My Orders</b><span>See every order and invoice</span></a>
        </div>
      </section>
    </div>
  );
}

function TrackCard({ t, cardRef }: { t: Tracking; cardRef: RefObject<HTMLElement | null> }) {
  const { awb, order, stage, times } = t;
  /* covers that failed to load are left out */
  const [broken, setBroken] = useState<number[]>([]);
  const etaTxt = stage === 4 ? "Delivered " + fmtWhen(times[4]) : "Expected by " + fmtWhen(times[4]);
  return (
    <section className="tr-card" ref={cardRef}>
      <div className="tr-card__top">
        <div><span className="tr-k">AWB</span><b className="tr-awb">{awb}</b></div>
        <div><span className="tr-k">Status</span><b className={"tr-status tr-status--" + (stage === 4 ? "done" : "go")}>{STEPS[stage]}</b></div>
        <div><span className="tr-k">{stage === 4 ? "Delivered" : "Delivery"}</span><b>{etaTxt.replace(/^(Delivered|Expected by) /, "")}</b></div>
      </div>
      {order && (
        <div className="tr-items">
          {(order.items || []).map((it, i) =>
            broken.includes(i) ? null : (
              <img key={i} src={it.img || "../books/covers/" + it.id + ".jpg"} alt="" loading="lazy" onError={() => setBroken((b) => [...b, i])} />
            ),
          )}
          <span>{"Order #" + order.id + " · " + (order.addr || "")}</span>
        </div>
      )}
      <ol className="tr-steps">
        {STEPS.map((s, i) => {
          const state = i < stage ? "done" : i === stage ? (stage === 4 ? "done" : "now") : "todo";
          return (
            <li key={s} className={"is-" + state} aria-current={i === stage ? "step" : undefined}>
              <span className="tr-dot" aria-hidden="true"></span>
              <div>
                <b>{s}</b>
                {i <= stage ? <><span>{NOTES[i]}</span><time>{fmtWhen(times[i], true)}</time></> : <span>{i === 4 ? etaTxt : "Pending"}</span>}
              </div>
            </li>
          );
        })}
      </ol>
      <p className="tr-fine">Design preview — there's no live courier feed, so this timeline is illustrative.</p>
    </section>
  );
}
