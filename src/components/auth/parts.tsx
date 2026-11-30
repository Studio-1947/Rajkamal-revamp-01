"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { strength, type AuthViewName } from "@/lib/auth";
import { toast } from "@/lib/store";
import { I } from "./icons";

/* Building blocks shared by the sign-in screens (as auth.js wrote them): brand panel, tabs, fields, the OTP step and
   the result states. */

/* ---------- the brand side: same on every screen, copy from the live pages ---------- */
const BRAND: Record<AuthViewName, [string, string]> = {
  login: ["Welcome Back", "Sign in to access your premium account, track your orders, and discover new publications."],
  register: ["Join Our Community", "Create an account to quickly checkout, track your orders, and manage your wishlist."],
  "forgot-password": ["Forgot your password?", "It happens. We'll send a secure link to the email on your account."],
  "reset-password": ["Choose a new password", "Pick something you'll remember — at least 8 characters."],
  verify: ["Email verification", "One last step to keep your account secure."],
};

/** a fanned cover; a missing one is removed (also when it failed before React hydrated) */
function StackCover({ id, i }: { id: string; i: number }) {
  const ref = useRef<HTMLImageElement>(null);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const img = ref.current;
    /* the image failed before hydration, when onError had already fired */
    if (img && img.complete && img.naturalWidth === 0) setGone(true);
  }, []);
  if (gone) return null;
  return <img ref={ref} src={`/books/covers/${id}.jpg`} alt="" style={{ "--i": i } as CSSProperties} onError={() => setGone(true)} />;
}

export function Brand({ view, covers }: { view: AuthViewName; covers: string[] }) {
  const b = BRAND[view] || BRAND.login;
  return (
    <aside className="auth-brand">
      <p className="auth-brand__eyebrow">Rajkamal Prakashan Samuh</p>
      <h1 className="auth-brand__title">{b[0]}</h1>
      <p className="auth-brand__text">{b[1]}</p>
      <ul className="auth-perks">
        <li>{I.track}<span>Track every order from dispatch to doorstep</span></li>
        <li>{I.heart}<span>Save books to wishlists and come back to them</span></li>
        <li>{I.bolt}<span>Faster checkout with saved addresses</span></li>
      </ul>
      {covers.length > 0 && (
        <div className="auth-stack" aria-hidden="true">
          {covers.map((id, i) => <StackCover key={i} id={id} i={i} />)}
        </div>
      )}
    </aside>
  );
}

/* ---------- focus after the next render (a screen or tab that is about to be drawn) ---------- */
export function useFocusLater() {
  const want = useRef<string | null>(null);
  useEffect(() => {
    if (!want.current) return;
    document.getElementById("auth")?.querySelector<HTMLElement>(want.current)?.focus();
    want.current = null;
  });
  return (selector: string) => {
    want.current = selector;
  };
}

/* ---------- tabs (sign-in / sign-up method) ---------- */
export type TabItem<T extends string> = [T, string, ReactNode];

/** click picks a tab (then the form's first field gets focus); ← / → move between them (focus stays on the tab) */
export function Tabs<T extends string>({ name, items, on, onPick }: { name: string; items: TabItem<T>[]; on: T; onPick: (t: T, byKey: boolean) => void }) {
  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const all = [...e.currentTarget.querySelectorAll<HTMLElement>("[data-tab]")];
    const i = all.indexOf(document.activeElement as HTMLElement);
    if (i < 0) return;
    e.preventDefault();
    onPick(items[(i + (e.key === "ArrowRight" ? 1 : items.length - 1)) % items.length][0], true);
  };
  return (
    <div className="auth-tabs" role="tablist" aria-label={name} onKeyDown={keys}>
      {items.map(([t, label, icon]) => (
        <button key={t} type="button" role="tab" className={"auth-tab" + (t === on ? " is-on" : "")} data-tab={t} aria-selected={t === on} onClick={() => onPick(t, false)}>
          {icon}<span>{label}</span>
        </button>
      ))}
    </div>
  );
}

/* ---------- fields and their checks ---------- */
export interface FieldDef {
  name: string;
  label: string;
  type?: string;
  ph?: string;
  prefix?: string;
  auto?: string;
  mode?: "tel";
  value?: string;
  help?: string;
  optional?: boolean;
  meter?: boolean;
}

/** per field name: its error ("" once it passed). A field that was never checked has no entry (no aria-invalid / role). */
export type Checks = Record<string, string>;

/* the attributes the site's form rules give these fields (src/components/site/forms; they still filter what can be typed) */
const RULE_ATTRS = {
  tel: { maxLength: 16 },
  name: { autoCapitalize: "words", spellCheck: false },
} as const;

export function Field({ o, msg }: { o: FieldDef; msg?: string }) {
  const id = "f-" + o.name;
  const [show, setShow] = useState(false);
  const [level, setLevel] = useState<number | null>(null);
  const pw = o.type === "password";
  const checked = msg !== undefined;
  const rule = o.type === "tel" ? RULE_ATTRS.tel : o.name === "name" ? RULE_ATTRS.name : {};
  return (
    <div className={"auth-field" + (o.prefix ? " auth-field--prefix" : "") + (msg ? " is-bad" : "")}>
      <label htmlFor={id}>{o.label}{o.optional && <> <i>(optional)</i></>}</label>
      <div className="auth-input">
        {o.prefix && <span className="auth-prefix">{o.prefix}</span>}
        <input
          id={id} name={o.name} type={pw && show ? "text" : o.type || "text"} placeholder={o.ph} autoComplete={o.auto} inputMode={o.mode}
          defaultValue={o.value || undefined} aria-describedby={id + "-msg"} aria-invalid={checked ? (msg ? "true" : "false") : undefined} {...rule}
          onInput={o.meter ? (e) => { const v = e.currentTarget.value; setLevel(v ? Math.max(1, strength(v)) : 0); } : undefined}
        />
        {pw && (
          <button type="button" className="auth-eye" data-eye={id} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} onClick={() => setShow(!show)}>
            {I.eye}
          </button>
        )}
      </div>
      <p className="auth-msg" id={id + "-msg"} data-help={checked ? o.help || "" : undefined} role={checked ? (msg ? "alert" : "status") : undefined}>
        {msg || o.help || ""}
      </p>
      {o.meter && <div className="auth-meter" data-meter={id} aria-hidden="true" data-s={level ?? undefined}><i></i><i></i><i></i><i></i></div>}
    </div>
  );
}

/** A form's checks: `run` records each field's result, focuses the first failing field and says whether all passed;
    `onInput` clears a field's error as soon as it is edited. */
export function useChecks() {
  const [checks, setChecks] = useState<Checks>({});
  const run = (f: HTMLFormElement, rules: [string, string][]) => {
    const c = { ...checks };
    for (const [n, m] of rules) c[n] = m;
    setChecks(c);
    const bad = rules.find(([, m]) => m);
    if (bad) (f.elements.namedItem(bad[0]) as HTMLInputElement).focus();
    return !bad;
  };
  const onInput = (e: FormEvent<HTMLFormElement>) => {
    const n = (e.target as HTMLInputElement).name;
    if (n && checks[n]) setChecks((c) => ({ ...c, [n]: "" }));
  };
  return { checks, reset: () => setChecks({}), run, onInput };
}

/** the named field's value */
export const val = (f: HTMLFormElement, n: string) => (f.elements.namedItem(n) as HTMLInputElement).value;

export const Primary = ({ label }: { label: string }) => <button type="submit" className="auth-btn">{label}</button>;
export const Demo = () => <p className="auth-demo">Design preview — nothing is sent, and any 6-digit code signs you in.</p>;

export function State({ kind, title, text, actions }: { kind: "ok" | "mail" | "warn"; title: string; text: ReactNode; actions?: ReactNode }) {
  return (
    <div className={"auth-state auth-state--" + kind}>
      <span className="auth-state__ic">{kind === "ok" ? I.ok : kind === "mail" ? I.inbox : I.warn}</span>
      <h2>{title}</h2><p>{text}</p>{actions}
    </div>
  );
}

/** "You're signed in": shown for a moment, then on to ?next= or the account page */
export function SignedIn({ msg, href }: { msg: string; href: string }) {
  useEffect(() => {
    const t = setTimeout(() => location.assign(href), 900);
    return () => clearTimeout(t);
  }, [href]);
  return <State kind="ok" title={msg} text="Taking you to your account…" />;
}

/* ---------- OTP step (login + register) ---------- */
export function OtpStep({ dest, via, onBack, onDone }: { dest: string; via: "WhatsApp" | "email"; onBack: () => void; onDone: () => void }) {
  const boxes = useRef<HTMLInputElement[]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const [bad, setBad] = useState(false);
  const [msg, setMsg] = useState("");
  /** seconds shown before "Resend code" appears (30 → 1), 0 once it has */
  const [left, setLeft] = useState(30);
  /** bumped by "Resend code", which starts the countdown again */
  const [round, setRound] = useState(0);

  useEffect(() => boxes.current[0]?.focus(), []);
  useEffect(() => {
    let n = 30;
    const t = setInterval(() => {
      setLeft(--n);
      if (!n) clearInterval(t);
    }, 1000);
    return () => clearInterval(t);
  }, [round]);

  const all = () => boxes.current;
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = all().map((x) => x.value).join("");
    if (code.length < 6) {
      setBad(true);
      setMsg("Enter all 6 digits of the code.");
      (all().find((x) => !x.value) || all()[0]).focus();
      return;
    }
    onDone();
  };

  return (
    <>
      <button type="button" className="auth-back" data-back="" onClick={onBack}>← Change {via === "WhatsApp" ? "number" : "email"}</button>
      <h2>Enter the 6-digit code</h2>
      <p className="auth-lede">We sent a code {via === "WhatsApp" ? "on WhatsApp to " : "to "}<b>{dest}</b>. It's valid for 10 minutes.</p>
      <form className="auth-form" noValidate ref={formRef} onSubmit={submit}>
        <div className={"auth-otp" + (bad ? " is-bad" : "")} role="group" aria-label="6-digit code">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <input
              key={i} ref={(el) => { if (el) boxes.current[i] = el; }} type="text" inputMode="numeric" autoComplete={i ? "off" : "one-time-code"} maxLength={1} aria-label={`Digit ${i + 1}`}
              onInput={(e) => {
                const b = e.currentTarget, bs = all();
                b.value = b.value.replace(/\D/g, "").slice(-1);
                setBad(false);
                if (b.value && bs[i + 1]) bs[i + 1].focus();
                if (bs.every((x) => x.value)) formRef.current?.requestSubmit();
              }}
              onKeyDown={(e) => {
                const b = e.currentTarget, bs = all();
                if (e.key === "Backspace" && !b.value && bs[i - 1]) {
                  bs[i - 1].focus();
                  bs[i - 1].value = "";
                  e.preventDefault();
                } else if (e.key === "ArrowLeft" && bs[i - 1]) bs[i - 1].focus();
                else if (e.key === "ArrowRight" && bs[i + 1]) bs[i + 1].focus();
              }}
              onPaste={(e) => {
                const d = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6), bs = all();
                if (!d) return;
                e.preventDefault();
                d.split("").forEach((c, j) => { if (bs[j]) bs[j].value = c; });
                (bs[d.length] || bs[5]).focus();
                if (d.length === 6) formRef.current?.requestSubmit();
              }}
            />
          ))}
        </div>
        <p className="auth-msg auth-otp-msg" role="status">{msg}</p>
        <Primary label="Verify & continue" />
        <p className="auth-resend">
          <span data-left="">{left ? `Resend code in 0:${left < 10 ? "0" : ""}${left}` : "Didn't get it? "}</span>
          <button type="button" className="auth-link" data-resend="" hidden={left > 0} onClick={() => { setLeft(30); setRound(round + 1); toast("A new code is on its way"); }}>Resend code</button>
        </p>
      </form>
      <Demo />
    </>
  );
}
