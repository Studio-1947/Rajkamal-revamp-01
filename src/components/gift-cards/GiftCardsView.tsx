"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { parse } from "@/lib/checkout";
import { DEFAULT_AMT, emailOk, inr, inRange, nameOk, newGiftCard, PRESETS, type GiftCard } from "@/lib/gift-cards";

/* Gift cards (was public/gift-cards/gift-cards.js). Design preview: no payment is taken; a card bought as a code can be
   added to the account's gift cards (localStorage "rk-giftcards", only when signed in: "rk-signed-in" not false).
   Inputs are uncontrolled, so the site's form rules (src/components/site/forms) keep filtering what can be typed (digits in the amount, letters in
   names); their messages and the live card preview are React state. */

const LOGO = "/kt/assets/logo/rkp-logo-text-only-white.svg";

type Field = "amt" | "toName" | "toEmail" | "name" | "email";
/** each field's help text, shown under it when there is no error */
const HELP: Record<Field, string> = { amt: "Any amount from ₹10 to ₹10,000.", toName: "", toEmail: "", name: "", email: "We'll send the receipt here." };
/** per field, once it has been checked: its error ("" when fine) */
type Checks = Partial<Record<Field, string>>;

interface Done {
  card: GiftCard;
  who: string;
  toEmail: string;
  signed: boolean;
}

export function GiftCardsView() {
  const [amt, setAmtState] = useState<{ n: number; preset: boolean }>({ n: DEFAULT_AMT, preset: true });
  const [via, setVia] = useState<"email" | "code">("email");
  const [checks, setChecks] = useState<Checks>({});
  const [toName, setToName] = useState("");
  const [note, setNote] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const [added, setAdded] = useState(false);
  const [copy, setCopy] = useState("Copy");
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLElement>(null);

  /* move focus to the confirmation for screen readers */
  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  const input = (name: Field) => formRef.current!.elements.namedItem(name) as HTMLInputElement;
  const setAmt = (n: number, preset: boolean) => setAmtState({ n, preset });
  /** show (msg) or clear ("") a field's error */
  const check = (f: Field, msg: string) => setChecks((c) => ({ ...c, [f]: msg }));
  const ok = inRange(amt.n);

  const onInput = (e: FormEvent<HTMLFormElement>) => {
    const t = e.target as HTMLInputElement | HTMLTextAreaElement;
    const name = t.name as Field | "note";
    if (t.closest(".is-bad") && name !== "note") check(name, "");
    if (name === "amt") {
      if (t.value) setAmt(Math.round(+t.value), false);
      else setAmt(DEFAULT_AMT, true);
    }
    if (name === "toName") setToName(t.value);
    if (name === "note") setNote(t.value);
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, n = amt.n, c: Checks = { ...checks };
    let good = true;
    const err = (f: Field, msg: string) => {
      c[f] = msg;
      return !msg;
    };
    if (input("amt").value) good = err("amt", inRange(n) ? "" : "Choose an amount between ₹10 and ₹10,000.") && good;
    if (via === "email") {
      const tn = input("toName").value;
      good = err("toName", !tn.trim() ? "Who is it for?" : nameOk(tn) ? "" : "Use letters only — no numbers or symbols.") && good;
      good = err("toEmail", emailOk(input("toEmail").value) ? "" : "Enter their email address.") && good;
    }
    const nm = input("name").value;
    good = err("name", !nm.trim() ? "Enter your name." : nameOk(nm) ? "" : "Use letters only — no numbers or symbols.") && good;
    good = err("email", emailOk(input("email").value) ? "" : "Enter your email address.") && good;
    if (!good) {
      flushSync(() => setChecks(c));
      form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }
    const signed = parse<boolean>(localStorage.getItem("rk-signed-in"), true) !== false;
    setChecks(c);
    setDone({ card: newGiftCard(n), who: via === "email" ? input("toName").value.trim() : "", toEmail: input("toEmail").value.trim(), signed });
  };

  const addToAccount = (gc: GiftCard) => {
    const all = parse<GiftCard[]>(localStorage.getItem("rk-giftcards"), []);
    all.unshift(gc);
    try {
      localStorage.setItem("rk-giftcards", JSON.stringify(all));
    } catch {}
    setAdded(true);
  };

  const field = (name: Field, label: string, type: string, ph: string, extra?: { autoCapitalize: string; spellCheck: boolean }) => {
    const msg = checks[name];
    return (
      <div className={"gc-field" + (msg ? " is-bad" : "")}>
        <label htmlFor={"g-" + name}>{label} <b aria-hidden="true">*</b></label>
        <input
          id={"g-" + name} name={name} type={type} placeholder={ph} required aria-describedby={"g-" + name + "-msg"}
          aria-invalid={msg === undefined ? undefined : msg ? "true" : "false"} {...extra}
        />
        <p className="gc-msg" id={"g-" + name + "-msg"} data-help={msg === undefined ? undefined : HELP[name]}>{msg || HELP[name]}</p>
      </div>
    );
  };
  const words = { autoCapitalize: "words", spellCheck: false };
  const to = via === "email" ? (toName.trim() ? "For " + toName.trim() : "For someone who loves books") : "For you to give";
  const amtMsg = checks.amt;

  return (
    <div className="hp-wrap">
      <header className="gc-head">
        <p className="bk-eyebrow">Gift cards</p>
        <h1 className="bk-title">The gift of stories</h1>
        <p className="gc-lede">Let someone you love choose their next favourite book. Gift cards are delivered instantly — by email or as a code — and never expire unless you choose otherwise.</p>
        <ul className="gc-facts"><li>Instant delivery</li><li>Partial balance use</li><li>₹10 – ₹10,000</li></ul>
      </header>
      <div className="gc-grid">
        {done ? (
          <section className="gc-done" aria-live="polite" tabIndex={-1} ref={doneRef}>
            <span className="gc-done__ic" aria-hidden="true">✓</span>
            <h2>{done.who ? "Your gift is on its way to " + done.who : "Here's your gift card"}</h2>
            <p>
              {done.who ? <>We've emailed a {inr(done.card.initial)} gift card to <b>{done.toEmail}</b>. A receipt is on its way to you.</> : "Keep this code safe — it works like cash at checkout."}
            </p>
            <div className="gc-done__code">
              <code>{done.card.number}</code>
              <button
                type="button" className="gc-copy" data-code={done.card.number}
                onClick={() => (navigator.clipboard ? navigator.clipboard.writeText(done.card.number) : Promise.reject()).then(() => setCopy("Copied"), () => setCopy("Select & copy"))}
              >{copy}</button>
            </div>
            <div className="gc-done__actions">
              {!done.who && done.signed ? (
                added ? <span className="gc-added">Added to your account ✓</span> : <button type="button" className="gc-buy" data-add="" onClick={() => addToAccount(done.card)}>Add to my account</button>
              ) : null}
              <a className="gc-ghost" href="/account/?tab=giftcard">My Gift Cards →</a>
              <button type="button" className="gc-ghost" data-again="" onClick={() => location.reload()}>Buy another</button>
            </div>
            <p className="gc-fine">Design preview — no payment was taken and nothing was emailed.</p>
          </section>
        ) : (
          <form className="gc-form" id="gcForm" noValidate ref={formRef} onInput={onInput} onSubmit={submit}>
            <fieldset className="gc-step">
              <legend><span>1</span>Choose an amount</legend>
              <div className="gc-presets" role="radiogroup" aria-label="Amount">
                {PRESETS.map((p) => {
                  const on = p === amt.n && amt.preset;
                  return (
                    <button
                      key={p} type="button" role="radio" className={"gc-preset" + (on ? " is-on" : "")} data-amt={p} aria-checked={on}
                      onClick={() => {
                        input("amt").value = "";
                        check("amt", "");
                        setAmt(p, true);
                      }}
                    >{inr(p)}</button>
                  );
                })}
              </div>
              <div className={"gc-field gc-field--amt" + (amtMsg ? " is-bad" : "")}>
                <label htmlFor="g-amt">Or enter an amount</label>
                <div className="gc-amt">
                  <span>₹</span>
                  <input
                    id="g-amt" name="amt" type="text" inputMode="numeric" data-rule="digits" data-max="5" placeholder="10 – 10,000" aria-describedby="g-amt-msg"
                    aria-invalid={amtMsg === undefined ? undefined : amtMsg ? "true" : "false"}
                  />
                </div>
                <p className="gc-msg" id="g-amt-msg" data-help={amtMsg === undefined ? undefined : HELP.amt}>{amtMsg || HELP.amt}</p>
              </div>
            </fieldset>
            <fieldset className="gc-step">
              <legend><span>2</span>How should it arrive?</legend>
              <div className="gc-via" role="radiogroup" aria-label="Delivery">
                {(
                  [
                    ["email", "Send via email", "We email it to them, right away"],
                    ["code", "Get the code", "Print it, write it in a card, or keep it"],
                  ] as const
                ).map(([v, b, s]) => (
                  <button key={v} type="button" role="radio" className={"gc-via__opt" + (via === v ? " is-on" : "")} data-via={v} aria-checked={via === v} onClick={() => setVia(v)}>
                    <b>{b}</b><span>{s}</span>
                  </button>
                ))}
              </div>
              <div className="gc-to" id="gcTo" hidden={via !== "email"}>
                {field("toName", "Their name", "text", "Who is it for?", words)}
                {field("toEmail", "Their email", "email", "name@example.com")}
              </div>
            </fieldset>
            <fieldset className="gc-step">
              <legend><span>3</span>From you</legend>
              <div className="gc-two">
                {field("name", "Your name", "text", "Your name", words)}
                {field("email", "Your email", "email", "you@example.com")}
              </div>
              <div className="gc-field">
                <label htmlFor="g-note">Personal message <i>(optional)</i></label>
                <textarea id="g-note" name="note" rows={3} maxLength={300} placeholder="Happy reading!"></textarea>
                <p className="gc-msg gc-count" id="g-note-msg">{note.length + "/300"}</p>
              </div>
            </fieldset>
            <div className="gc-pay">
              <div><span>You pay</span><b id="gcPay">{ok ? inr(amt.n) : "—"}</b></div>
              <button type="submit" className="gc-buy">Buy Gift Card</button>
            </div>
            <p className="gc-fine">Secure payment powered by Razorpay. <span>Design preview — no payment is taken.</span></p>
          </form>
        )}
        <aside className="gc-side">
          <div className="gc-card" id="gcCard" aria-hidden="true">
            <div className="gc-card__top"><img src={LOGO} alt="" /><span>Gift Card</span></div>
            <div className="gc-card__amt" data-p="amt">{ok ? inr(amt.n) : "₹ ——"}</div>
            <div className="gc-card__to" data-p="to">{to}</div>
            <div className="gc-card__msg" data-p="msg">{note.trim() ? "“" + note.trim() + "”" : ""}</div>
            <div className="gc-card__code">{done ? done.card.number : "RKGC-XXXX-XXXX-XXXX"}</div>
          </div>
          <ol className="gc-how">
            <li><b>Pick an amount</b><span>Anything from ₹10 to ₹10,000.</span></li>
            <li><b>Send it or keep the code</b><span>Delivered instantly by email, or shown to you as a code.</span></li>
            <li><b>They choose the books</b><span>Use it at checkout — whatever is left stays on the card.</span></li>
          </ol>
          <a className="gc-mine" href="/account/?tab=giftcard">My Gift Cards <span aria-hidden="true">→</span></a>
        </aside>
      </div>
    </div>
  );
}
