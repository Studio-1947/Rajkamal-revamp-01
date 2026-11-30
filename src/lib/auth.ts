/* Sign-in screens (was public/auth/auth.js): URL inputs, checks, masks and the demo session.
   Design preview: nothing is sent — any 6-digit code works, and signing in sets the same demo flag the account page
   uses: localStorage "rk-signed-in" (true) and the profile in "rk-profile" ({ name, email, phone, since, … }). */

export type AuthViewName = "login" | "register" | "verify" | "forgot-password" | "reset-password";

/** What the screens read from the query string: ?mode=password (login), ?token= (verify, reset), ?next= (all). */
export interface AuthQuery {
  mode: string | null;
  token: string | null;
  next: string | null;
}

type Params = Record<string, string | string[] | undefined>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? null;

export function authQuery(params: Params): AuthQuery {
  return { mode: first(params.mode), token: first(params.token), next: first(params.next) };
}

/** Where to go after signing in: a same-site ?next= path (as given, so a relative one resolves like on the static
    page, which sat in the same folder), otherwise the account page. */
export function nextUrl(next: string | null): string {
  return next && /^(\/|\.\.?\/)(?!\/)/.test(next) ? next : "/account/";
}

/** carries ?next= over to another sign-in screen */
export function withNext(path: string, next: string | null): string {
  return path + (next ? (path.indexOf("?") < 0 ? "?" : "&") + "next=" + encodeURIComponent(next) : "");
}

/* ---------- checks (phone / email as in auth.js, name as window.RKForms.nameOk in public/kt/forms.js) ---------- */
export const cleanPhone = (v: string) => v.replace(/[\s()-]/g, "");
export const phoneOk = (v: string) => {
  v = cleanPhone(v);
  return /^[6-9]\d{9}$/.test(v) || /^\+\d{8,15}$/.test(v);
};
export const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const nameOk = (v: string) => {
  v = String(v || "").trim();
  return v.length >= 2 && !/\d/.test(v) && /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u.test(v);
};
/** password strength 0–4 (length ≥ 8, mixed case, a digit, a symbol or length ≥ 12) */
export function strength(v: string): number {
  let s = 0;
  if (v.length >= 8) s++;
  if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s++;
  if (/\d/.test(v)) s++;
  if (/[^A-Za-z0-9]/.test(v) || v.length >= 12) s++;
  return s;
}
export function maskPhone(v: string): string {
  v = cleanPhone(v);
  const n = v.replace(/^\+?91(?=\d{10}$)/, "");
  return (v[0] === "+" && n === v ? "" : "+91 ") + n.slice(0, 2) + "•••••" + n.slice(-3);
}
export function maskEmail(v: string): string {
  const p = v.trim().split("@");
  return p[0].slice(0, 2) + "•••@" + p[1];
}

/* ---------- the demo session (browser only) ---------- */
function read<T>(k: string, d: T): T {
  try {
    const v = JSON.parse(localStorage.getItem(k) || "null");
    return v == null ? d : v;
  } catch {
    return d;
  }
}
function write(k: string, v: unknown) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
}

export interface Profile {
  name?: string;
  email?: string;
  phone?: string;
  since?: string;
  [k: string]: unknown;
}

/** merges the non-empty fields into "rk-profile" */
export function saveProfile(patch: Profile) {
  const p = read<Profile>("rk-profile", {});
  for (const k of Object.keys(patch)) if (patch[k]) p[k] = patch[k];
  write("rk-profile", p);
}
/** sets "rk-profile" name / email as given (the email + password sign-up) */
export function setProfileNameEmail(name: string, email: string) {
  const p = read<Profile>("rk-profile", {});
  p.name = name;
  p.email = email;
  write("rk-profile", p);
}
export function markSignedIn() {
  write("rk-signed-in", true);
}
