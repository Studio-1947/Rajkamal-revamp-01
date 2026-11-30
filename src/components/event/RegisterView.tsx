"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { eventHref, type EventDetail, type EventForm, type EventStatus } from "@/components/events/logic";
import { downloadIcs } from "./ics";
import { useStatuses } from "./useStatuses";

/* Event registration (was public/events/register/register.js): fields and bilingual labels as on
   rajkamalprakashan.com/events/<id>/register. Design preview: the registration is kept in this browser only
   (localStorage "rk-event-regs"), and a visitor who already registered sees the confirmation again.
   Closed (no registration needed, or the event is over) is decided by upcoming / live / past, which the server works
   out on Indian time and the browser re-checks on its own clock. */

const KEY = "rk-event-regs";

interface Registration {
  name: string;
  phone: string;
  email: string;
  cat: string;
  heard: string;
  other: string;
  at: string;
}

function readAll(): Record<string, Registration> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "null") ?? {};
  } catch {
    return {};
  }
}

/* the site's shared checks (window.RKForms in public/kt/forms.js) */
const nameOk = (v: string) => {
  v = String(v || "").trim();
  return v.length >= 2 && !/\d/.test(v) && /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u.test(v);
};
const phoneOk = (v: string) => {
  v = String(v || "").replace(/[\s()-]/g, "");
  return /^[6-9]\d{9}$/.test(v) || /^\+\d{8,15}$/.test(v);
};
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || "").trim());

const MSG = {
  name: "Name can only contain letters — no numbers or symbols.",
  phone: "Enter a valid 10-digit mobile number starting with 6–9.",
};

type FieldId = "r-name" | "r-phone" | "r-email";
/** per field: its message, and aria-invalid once it has been checked ("true" / "false", absent before) */
type Checks = Partial<Record<FieldId, { msg: string; invalid: "true" | "false" }>>;

export function RegisterView({ e, form: F, statuses }: { e: EventDetail; form: EventForm; statuses: Record<string, EventStatus> }) {
  const s = useStatuses([e], statuses)(e.id);
  const [mine, setMine] = useState<Registration | null>(null);
  const [checks, setChecks] = useState<Checks>({});
  const [heardOther, setHeardOther] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLElement>(null);

  /* an earlier registration in this browser shows the confirmation */
  useEffect(() => {
    const r = readAll()[e.id];
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable in the browser
    if (r) setMine(r);
  }, [e.id]);
  const closed = !e.register || s.k === "past";
  useEffect(() => {
    if (mine && !closed) doneRef.current?.focus();
  }, [mine, closed]);

  const back = <a className="evr-back" href={eventHref(e.id)} lang="hi">← कार्यक्रम पर वापस जाएँ</a>;
  const summary = (
    <div className="evr-event">
      <img src={e.imgs[0]} alt="" />
      <div><b lang="hi">{e.title}</b><span lang="hi">{e.sub}</span><span>{e.when}</span></div>
    </div>
  );

  if (closed) {
    return (
      <div className="evr">
        {back}
        <section className="evr-card evr-done">
          <h1>Registration is closed</h1>
          <p>{s.k === "past" ? "This event has already taken place." : "This event doesn't need registration — just come along."}</p>
          {summary}
          <a className="ev-btn" href="/events/">See upcoming events</a>
        </section>
      </div>
    );
  }

  if (mine) {
    return (
      <div className="evr">
        {back}
        <section className="evr-card evr-done" tabIndex={-1} ref={doneRef}>
          <span className="evr-ok" aria-hidden="true">✓</span>
          <h1>You&apos;re registered!</h1>
          <p>
            See you there, {mine.name.split(" ")[0]}.{" "}
            {mine.email ? <>We&apos;ll send the details to <b>{mine.email}</b>.</> : <>We&apos;ll message the details to <b>{mine.phone}</b>.</>}
          </p>
          {summary}
          <div className="evr-actions">
            <button type="button" className="ev-btn" data-ics="" onClick={() => downloadIcs(e, new URL(eventHref(e.id), location.href).href)}>Add to calendar</button>
            <a className="ev-btn ev-btn--ghost" href={e.map || "/events/event/?id=" + e.id} {...(e.map ? { target: "_blank", rel: "noopener noreferrer" } : {})}>Get directions</a>
          </div>
          <p className="evr-fine">Design preview — nothing was sent; this registration is saved in this browser only.</p>
        </section>
      </div>
    );
  }

  const input = (name: string) => formRef.current?.elements.namedItem(name) as HTMLInputElement;
  /** show (msg) or clear ("") a field's message; true when it passed */
  const err = (c: Checks, id: FieldId, msg: string) => {
    c[id] = { msg, invalid: msg ? "true" : "false" };
    return !msg;
  };
  const check = (id: FieldId, msg: string) => setChecks((cur) => ({ ...cur, [id]: { msg, invalid: msg ? "true" : "false" } }));
  const field = (id: FieldId) => ({ "aria-invalid": checks[id]?.invalid });
  const cls = (id: FieldId) => (checks[id]?.msg ? "evr-field is-bad" : "evr-field");

  const submit = (x: FormEvent<HTMLFormElement>) => {
    x.preventDefault();
    const nm = input("name"), ph = input("phone"), em = input("email");
    const p = ph.value.replace(/[\s()-]/g, "");
    const c: Checks = { ...checks };
    let ok = err(c, "r-name", !nm.value.trim() ? "Enter your name." : /\d/.test(nm.value) || !nameOk(nm.value) ? MSG.name : "");
    ok = err(c, "r-phone", !p || phoneOk(p) ? "" : MSG.phone) && ok;
    ok = err(c, "r-email", !em.value.trim() || emailOk(em.value) ? "" : "That email doesn't look right.") && ok;
    if (ok && !p && !em.value.trim()) ok = err(c, "r-phone", "Add a mobile number or email so we can send you the details.");
    setChecks(c);
    if (!ok) {
      ([["r-name", nm], ["r-phone", ph], ["r-email", em]] as const).find(([id]) => c[id]?.invalid === "true")?.[1].focus();
      return;
    }
    const r: Registration = {
      name: nm.value.trim(),
      phone: p,
      email: em.value.trim(),
      cat: input("cat").value,
      heard: input("heard").value,
      other: input("other").value.trim(),
      at: new Date().toISOString(),
    };
    const all = readAll();
    all[e.id] = r;
    try {
      localStorage.setItem(KEY, JSON.stringify(all));
    } catch {}
    setMine(r);
  };

  const sel = (name: string, label: string, opts: [string, string][]) => (
    <div className="evr-field">
      <label htmlFor={`r-${name}`} lang="hi">{label}</label>
      <select id={`r-${name}`} name={name} onChange={name === "heard" ? (ev) => setHeardOther(ev.target.value === "other") : undefined}>
        <option value="" lang="hi">एक विकल्प चुनें / Select an option</option>
        {opts.map((o) => <option key={o[0]} value={o[0]}>{o[1]}</option>)}
      </select>
    </div>
  );

  return (
    <div className="evr">
      {back}
      <section className="evr-card">
        <h1>Event Registration</h1>
        {summary}
        <form
          className="evr-form"
          noValidate
          ref={formRef}
          onSubmit={submit}
          onInput={(x) => {
            const t = x.target as HTMLElement;
            if (t.closest(".is-bad") && (t.id === "r-name" || t.id === "r-phone" || t.id === "r-email")) check(t.id, "");
          }}
        >
          <div className="evr-field"><label lang="hi">कार्यक्रम / Event</label><p className="evr-static" lang="hi">{e.title}</p></div>
          <div className={cls("r-name")}>
            <label htmlFor="r-name" lang="hi">नाम / Name <b aria-hidden="true">*</b></label>
            <input
              id="r-name" name="name" type="text" autoComplete="name" data-rule="name" autoCapitalize="words" spellCheck={false}
              placeholder="Enter your full name / अपना पूरा नाम लिखें" required aria-describedby="r-name-msg" {...field("r-name")}
              onBlur={(x) => {
                const v = x.target.value.trim();
                if (v && (!nameOk(v) || /\d/.test(v))) check("r-name", MSG.name);
              }}
            />
            <p className="evr-msg" id="r-name-msg">{checks["r-name"]?.msg}</p>
          </div>
          <div className="evr-two">
            <div className={cls("r-phone")}>
              <label htmlFor="r-phone" lang="hi">मोबाइल नंबर / Mobile Number</label>
              <input
                id="r-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel-national" data-rule="phone"
                placeholder="Enter 10-digit mobile number / 10 अंकों का मोबाइल नंबर" maxLength={16} aria-describedby="r-phone-msg" {...field("r-phone")}
                onBlur={(x) => {
                  const p = x.target.value.replace(/[\s()-]/g, "");
                  if (p && !phoneOk(p)) check("r-phone", MSG.phone);
                }}
              />
              <p className="evr-msg" id="r-phone-msg">{checks["r-phone"]?.msg}</p>
            </div>
            <div className={cls("r-email")}>
              <label htmlFor="r-email" lang="hi">ई-मेल / E-Mail</label>
              <input
                id="r-email" name="email" type="email" autoComplete="email" placeholder="name@example.com / ई-मेल पता" aria-describedby="r-email-msg" {...field("r-email")}
                onBlur={(x) => {
                  const em = x.target.value.trim();
                  if (em && !emailOk(em)) check("r-email", "Enter a valid email address (e.g. name@example.com).");
                }}
              />
              <p className="evr-msg" id="r-email-msg">{checks["r-email"]?.msg}</p>
            </div>
          </div>
          {sel("cat", "आप किस रूप में आ रहे हैं? / Category", F.categories)}
          {sel("heard", "आपको इस कार्यक्रम के बारे में कैसे पता चला? / How did you hear about this event?", F.heard)}
          <div className="evr-field" id="rOther" hidden={!heardOther}>
            <label htmlFor="r-other">Please specify</label>
            <input id="r-other" name="other" type="text" placeholder="Where did you hear about it?" />
          </div>
          <button type="submit" className="ev-btn ev-btn--block" lang="hi">पंजीकरण करें / Register</button>
          <p className="evr-fine">We&apos;ll only use your details for this event.</p>
        </form>
      </section>
    </div>
  );
}
