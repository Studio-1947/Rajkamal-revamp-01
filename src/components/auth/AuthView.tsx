"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  cleanPhone, emailOk, markSignedIn, maskEmail, maskPhone, nameOk, nextUrl, phoneOk, saveProfile, setProfileNameEmail, withNext,
  type AuthQuery, type AuthViewName, type Profile,
} from "@/lib/auth";
import { I } from "./icons";
import { Brand, Demo, Field, OtpStep, Primary, SignedIn, State, Tabs, useChecks, useFocusLater, val } from "./parts";

/* The sign-in screens (was public/auth/auth.js, which filled <main id="auth" data-view="…">): login (OTP or password),
   register, forgot / reset password, verify email. Copy and fields follow rajkamalprakashan.com/auth/*.
   Design preview: nothing is sent — any 6-digit code works, and signing in sets the demo session the account page
   reads (localStorage "rk-signed-in", profile in "rk-profile"); see src/lib/auth.ts. The first screen depends only on
   the query string (?mode, ?token, ?next), so it is rendered on the server. */

export function AuthView({ view, covers, q }: { view: AuthViewName; covers: string[]; q: AuthQuery }) {
  const card =
    view === "register" ? <RegisterCard q={q} />
    : view === "forgot-password" ? <ForgotCard />
    : view === "reset-password" ? <ResetCard q={q} />
    : view === "verify" ? <VerifyCard q={q} />
    : <LoginCard q={q} />;
  return (
    <div className="hp-wrap auth-wrap">
      <Brand view={view} covers={covers} />
      <section className="auth-card">{card}</section>
    </div>
  );
}

const PHONE_MSG = (v: string) => (!v.trim() ? "Enter your mobile number." : phoneOk(v) ? "" : "Enter a valid 10-digit mobile number (or +country code).");
const EMAIL_MSG = (v: string) => (!v.trim() ? "Enter your email address." : emailOk(v) ? "" : "That email doesn't look right.");
const OPTIONAL_EMAIL_MSG = (v: string) => (!v.trim() || emailOk(v) ? "" : "That email doesn't look right.");
const NAME_MSG = (v: string) => (!v.trim() ? "Enter your name." : nameOk(v) ? "" : "Use letters only — no numbers or symbols.");
const PASSWORD_MSG = (v: string) => (v.length >= 8 ? "" : "Use at least 8 characters.");

type Tab = "mobile" | "email";
type Step = { s: "form" } | { s: "otp"; dest: string; via: "WhatsApp" | "email" } | { s: "details" } | { s: "signed-in"; msg: string } | { s: "mail"; email: string };

/** the demo sign-in: saves the profile fields given, sets "rk-signed-in" and shows the confirmation */
function useSignIn(setStep: (s: Step) => void) {
  return (patch: Profile | null, msg: string) => {
    if (patch) saveProfile(patch);
    markSignedIn();
    setStep({ s: "signed-in", msg });
  };
}

/** a method switch redraws the form empty (and drops its errors); a click then focuses its first field */
function useTabs(initial: Tab, reset: () => void) {
  const [tab, setTab] = useState<Tab>(initial);
  const focusLater = useFocusLater();
  const pick = (t: Tab, byKey: boolean) => {
    if (t === tab) return;
    setTab(t);
    reset();
    focusLater(byKey ? `[data-tab="${t}"]` : ".auth-form input");
  };
  return [tab, pick] as const;
}

/* ---------- LOGIN ---------- */
function LoginCard({ q }: { q: AuthQuery }) {
  const otp = q.mode !== "password";
  const { checks, reset, run, onInput } = useChecks();
  const [tab, pick] = useTabs(otp ? "mobile" : "email", reset);
  const [step, setStep] = useState<Step>({ s: "form" });
  const signIn = useSignIn(setStep);

  if (step.s === "otp")
    return <OtpStep dest={step.dest} via={step.via} onBack={() => { reset(); setStep({ s: "form" }); }} onDone={() => signIn(null, "Welcome back!")} />;
  if (step.s === "signed-in") return <SignedIn msg={step.msg} href={nextUrl(q.next)} />;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget, mob = tab === "mobile";
    const rules: [string, string][] = [mob ? ["phone", PHONE_MSG(val(f, "phone"))] : ["email", EMAIL_MSG(val(f, "email"))]];
    if (!otp) rules.push(["password", val(f, "password") ? "" : "Enter your password."]);
    if (!run(f, rules)) return;
    if (!otp) return signIn(null, "Welcome back!");
    setStep(mob ? { s: "otp", dest: maskPhone(val(f, "phone")), via: "WhatsApp" } : { s: "otp", dest: maskEmail(val(f, "email")), via: "email" });
  };

  return (
    <>
      <h2>Sign in to your account</h2>
      <p className="auth-lede">
        {otp ? "Use your mobile number or email to get a one-time code." : "Sign in with your password."}{" "}
        <span className="auth-nowrap">New here? <a className="auth-link" href={withNext("/auth/register/", q.next)}>Create account</a></span>
      </p>
      <Tabs
        name="Sign-in method" on={tab} onPick={pick}
        items={otp ? [["mobile", "Mobile OTP", I.phone], ["email", "Email OTP", I.mail]] : [["mobile", "Mobile + Password", I.phone], ["email", "Email + Password", I.mail]]}
      />
      <form className="auth-form" noValidate key={tab} onSubmit={submit} onInput={onInput}>
        {tab === "mobile" ? (
          <Field
            o={{ name: "phone", label: "Mobile number", type: "tel", ph: "10-digit mobile number", prefix: "+91", auto: "tel-national", mode: "tel", help: otp ? "WhatsApp preferred. International numbers supported." : "" }}
            msg={checks.phone}
          />
        ) : (
          <Field o={{ name: "email", label: "Email address", type: "email", ph: "you@example.com", auto: "email" }} msg={checks.email} />
        )}
        {!otp && (
          <>
            <Field o={{ name: "password", label: "Password", type: "password", ph: "Your password", auto: "current-password" }} msg={checks.password} />
            <p className="auth-row"><a className="auth-link" href="/auth/forgot-password/">Forgot password?</a></p>
          </>
        )}
        {otp && <p className="auth-note">OTP valid for 10 minutes.</p>}
        <Primary label={otp ? "Send code" : "Sign in"} />
      </form>
      <p className="auth-switch">
        {otp
          ? <>Prefer a password? <a className="auth-link" href={withNext("/auth/login/?mode=password", q.next)}>Login via password instead</a></>
          : <>Prefer OTP? <a className="auth-link" href={withNext("/auth/login/", q.next)}>Login via OTP instead</a></>}
      </p>
      <Demo />
    </>
  );
}

/* ---------- REGISTER ---------- */
function RegisterCard({ q }: { q: AuthQuery }) {
  const { checks, reset, run, onInput } = useChecks();
  const [tab, pick] = useTabs("mobile", reset);
  const [step, setStep] = useState<Step>({ s: "form" });
  const [saved, setSaved] = useState<{ phone?: string; email?: string }>({});
  const signIn = useSignIn(setStep);

  if (step.s === "otp") return <OtpStep dest={step.dest} via="WhatsApp" onBack={() => { reset(); setStep({ s: "form" }); }} onDone={() => setStep({ s: "details" })} />;
  if (step.s === "details") return <Details email={saved.email || ""} onDone={(name, email) => signIn({ name, email, phone: saved.phone, since: new Date().toLocaleString("en-IN", { month: "long", year: "numeric" }) }, "Account created")} />;
  if (step.s === "signed-in") return <SignedIn msg={step.msg} href={nextUrl(q.next)} />;
  if (step.s === "mail")
    return (
      <State
        kind="mail" title="Check your inbox"
        text={<>We've sent a verification link to <b>{maskEmail(step.email)}</b>. Open it to activate your account.</>}
        actions={<><a className="auth-btn" href="/auth/verify/?token=demo">Open the link (demo)</a><a className="auth-link auth-state__alt" href="/auth/login/">Back to sign in</a></>}
      />
    );

  const mob = tab === "mobile";
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    if (mob) {
      if (!run(f, [["phone", PHONE_MSG(val(f, "phone"))], ["email", OPTIONAL_EMAIL_MSG(val(f, "email"))]])) return;
      setSaved({ phone: cleanPhone(val(f, "phone")), email: val(f, "email").trim() });
      setStep({ s: "otp", dest: maskPhone(val(f, "phone")), via: "WhatsApp" });
    } else {
      if (!run(f, [["name", NAME_MSG(val(f, "name"))], ["email", EMAIL_MSG(val(f, "email"))], ["password", PASSWORD_MSG(val(f, "password"))]])) return;
      setProfileNameEmail(val(f, "name").trim(), val(f, "email").trim());
      setStep({ s: "mail", email: val(f, "email") });
    }
  };

  return (
    <>
      <h2>Create an account</h2>
      <p className="auth-lede">It takes less than a minute. <span className="auth-nowrap"><a className="auth-link" href={withNext("/auth/login/", q.next)}>Sign in instead</a></span></p>
      <Tabs name="Sign-up method" on={tab} onPick={pick} items={[["mobile", "Mobile OTP", I.phone], ["email", "Email & Password", I.mail]]} />
      <form className="auth-form" noValidate key={tab} onSubmit={submit} onInput={onInput}>
        {mob ? (
          <>
            <p className="auth-note auth-note--top">Use your mobile number to sign in with OTP. We will ask for your name and email after you are in.</p>
            <Field
              o={{ name: "phone", label: "Mobile number", type: "tel", ph: "Enter 10-digit mobile number", prefix: "+91", auto: "tel-national", mode: "tel", help: "WhatsApp preferred. International numbers supported." }}
              msg={checks.phone}
            />
            <Field o={{ name: "email", label: "Email", type: "email", ph: "name@example.com (optional)", auto: "email", optional: true, help: "Used only if mobile delivery fails." }} msg={checks.email} />
            <p className="auth-note">OTP valid for 10 minutes.</p>
            <Primary label="Send code" />
          </>
        ) : (
          <>
            <Field o={{ name: "name", label: "Full name", ph: "Enter your full name", auto: "name" }} msg={checks.name} />
            <Field o={{ name: "email", label: "Email address", type: "email", ph: "name@example.com", auto: "email" }} msg={checks.email} />
            <Field
              o={{ name: "password", label: "Password", type: "password", ph: "At least 8 characters", auto: "new-password", help: "At least 8 characters. Mix letters and numbers for a stronger password.", meter: true }}
              msg={checks.password}
            />
            <Primary label="Create account" />
          </>
        )}
      </form>
      <p className="auth-fine">By continuing you agree to our <a className="auth-link" href="/terms-and-conditions/">Terms</a> and <a className="auth-link" href="/privacy-policy/">Privacy Policy</a>.</p>
      <Demo />
    </>
  );
}

/** after the sign-up code: name (and email, kept from the first step) */
function Details({ email, onDone }: { email: string; onDone: (name: string, email: string) => void }) {
  const { checks, run, onInput } = useChecks();
  useEffect(() => document.getElementById("f-name")?.focus(), []);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    if (!run(f, [["name", NAME_MSG(val(f, "name"))], ["email", OPTIONAL_EMAIL_MSG(val(f, "email"))]])) return;
    onDone(val(f, "name").trim(), val(f, "email").trim());
  };
  return (
    <>
      <h2>Tell us about you</h2><p className="auth-lede">You're in! Add your name so we know what to call you.</p>
      <form className="auth-form" noValidate onSubmit={submit} onInput={onInput}>
        <Field o={{ name: "name", label: "Full name", ph: "Enter your full name", auto: "name" }} msg={checks.name} />
        <Field o={{ name: "email", label: "Email", type: "email", ph: "name@example.com", auto: "email", optional: true, value: email, help: "For order updates and receipts." }} msg={checks.email} />
        <Primary label="Finish" />
      </form>
    </>
  );
}

/* ---------- FORGOT PASSWORD ---------- */
function ForgotCard() {
  const { checks, run, onInput } = useChecks();
  const [sentTo, setSentTo] = useState<string | null>(null);
  if (sentTo != null)
    return (
      <State
        kind="mail" title="Check your email"
        text={<>If an account exists for <b>{maskEmail(sentTo)}</b>, a reset link is on its way. It works once and expires in an hour.</>}
        actions={<><a className="auth-btn" href="/auth/reset-password/?token=demo">Open the reset link (demo)</a><a className="auth-link auth-state__alt" href="/auth/login/?mode=password">Return to sign in</a></>}
      />
    );
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    if (run(f, [["email", EMAIL_MSG(val(f, "email"))]])) setSentTo(val(f, "email"));
  };
  return (
    <>
      <h2>Reset your password</h2>
      <p className="auth-lede">Enter the email address linked to your account and we'll send you a secure link to choose a new password.</p>
      <form className="auth-form" noValidate onSubmit={submit} onInput={onInput}>
        <Field o={{ name: "email", label: "Email address", type: "email", ph: "you@example.com", auto: "email" }} msg={checks.email} />
        <Primary label="Send reset link" />
      </form>
      <p className="auth-switch">Remembered it? <a className="auth-link" href="/auth/login/?mode=password">Return to sign in</a></p>
    </>
  );
}

/* ---------- RESET PASSWORD (?token=) ---------- */
function ResetCard({ q }: { q: AuthQuery }) {
  const { checks, run, onInput } = useChecks();
  const [done, setDone] = useState(false);
  if (!q.token)
    return (
      <State
        kind="warn" title="Reset link missing" text="The password reset link is incomplete or has expired. Request a fresh link to continue."
        actions={<a className="auth-btn" href="/auth/forgot-password/">Request new link</a>}
      />
    );
  if (done) return <State kind="ok" title="Password updated" text="You can now sign in with your new password." actions={<a className="auth-btn" href="/auth/login/?mode=password">Sign in</a>} />;
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget, pw = val(f, "password"), again = val(f, "confirm");
    if (run(f, [["password", PASSWORD_MSG(pw)], ["confirm", !again ? "Type the password again." : again === pw ? "" : "The passwords don't match."]])) setDone(true);
  };
  return (
    <>
      <h2>Create a new password</h2><p className="auth-lede">Choose a password you haven't used here before.</p>
      <form className="auth-form" noValidate onSubmit={submit} onInput={onInput}>
        <Field
          o={{ name: "password", label: "New password", type: "password", ph: "At least 8 characters", auto: "new-password", help: "At least 8 characters. Mix letters and numbers for a stronger password.", meter: true }}
          msg={checks.password}
        />
        <Field o={{ name: "confirm", label: "Confirm new password", type: "password", ph: "Type it again", auto: "new-password" }} msg={checks.confirm} />
        <Primary label="Update password" />
      </form>
    </>
  );
}

/* ---------- VERIFY EMAIL (?token=): opening the link signs you in ---------- */
function VerifyCard({ q }: { q: AuthQuery }) {
  useEffect(() => {
    if (q.token) markSignedIn();
  }, [q.token]);
  if (!q.token)
    return (
      <State
        kind="warn" title="We could not verify your email" text="Verification token is missing. Please use the link from your email."
        actions={<><a className="auth-btn" href="/auth/login/">Go to sign in</a><p className="auth-state__fine">Need a new link? Try registering again or contact support if the issue persists.</p></>}
      />
    );
  const actions: ReactNode = <><a className="auth-btn" href={nextUrl(q.next)}>Continue to your account</a><a className="auth-link auth-state__alt" href="/books/?g=all">Start browsing books</a></>;
  return <State kind="ok" title="Email verified" text="Thanks — your account is active and you're signed in." actions={actions} />;
}
