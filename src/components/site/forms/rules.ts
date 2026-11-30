/* Type-safe form fields, site-wide (was public/kt/forms.js). Characters that don't belong in a field can't be typed or
   pasted into it:
     mobile numbers   → digits (and one leading "+" for international numbers), 10 digits for Indian numbers
     PIN / codes      → digits only, fixed length
     amounts          → digits only
     names, city      → letters (any script, so Hindi works), spaces and . ' -
     tracking numbers → letters and digits, upper-case
   A field can opt in or out with data-rule="phone|digits|name|code|off". <FormRules /> applies these to every input
   on the page, including ones added later (drawers, sheets, popups). */

export type Rule = "phone" | "digits" | "name" | "code";

export const RULES: Record<Rule, (v: string, el: HTMLInputElement) => string> = {
  phone: (v) => {
    const plus = /^\s*\+/.test(v),
      d = v.replace(/\D/g, "");
    return plus ? "+" + d.slice(0, 15) : d.slice(0, 10);
  },
  digits: (v, el) => {
    const d = v.replace(/\D/g, ""),
      max = +(el.getAttribute("data-max") ?? "") || +(el.getAttribute("maxlength") ?? "") || 0;
    return max > 0 ? d.slice(0, max) : d;
  },
  name: (v) =>
    v
      .replace(/\d+/g, "")
      .replace(/[^\p{L}\p{M} .'-]/gu, "")
      .replace(/\s{2,}/g, " ")
      .replace(/^\s+/, ""),
  code: (v) =>
    v
      .toUpperCase()
      .replace(/[^A-Z0-9-]/g, "")
      .slice(0, 25),
};

/** input types the rules never rewrite (and the up-front scan skips) */
export const SKIP_TYPES = /^(checkbox|radio|date|email|password|search|file|hidden|submit|button)$/;

/** which rule a field gets when it doesn't say (may set a default maxlength, as forms.js did) */
export function ruleFor(el: HTMLInputElement): string | null {
  if (el.dataset.rule) return el.dataset.rule === "off" ? null : el.dataset.rule;
  const n = (el.name || "").toLowerCase(),
    ac = (el.getAttribute("autocomplete") || "").toLowerCase();
  if (el.type === "tel" || n === "phone" || n === "mobile" || ac.indexOf("tel") === 0) return "phone";
  if (n === "pin" || n === "pincode" || n === "gcpin") {
    if (!el.getAttribute("maxlength")) el.setAttribute("maxlength", "6");
    return "digits";
  }
  if (n === "amt" || n === "amount" || n === "qty") return "digits";
  if (n === "name" || n === "toname" || n === "fullname" || n === "city" || n === "state" || ac === "name") return "name";
  if (n === "awb" || n === "gcnum") return "code";
  /* fallback for fields not listed above: match whole words in the name / id, split on - _ space and camelCase
     ("r-name", "toName", "billing_city"), so "shipping" doesn't count as "pin" and "contact-email" isn't a phone */
  const words = ((el.name || "") + " " + (el.id || ""))
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .split(/[^a-z0-9]+/);
  const has = (list: string[]) => list.some((w) => words.indexOf(w) >= 0);
  if (has(["email", "mail", "url", "link", "website"])) return null;
  if (has(["phone", "mobile", "tel", "whatsapp"])) return "phone";
  if (has(["pin", "pincode", "zip", "otp"])) {
    if (!el.getAttribute("maxlength") && !has(["otp"])) el.setAttribute("maxlength", "6");
    return "digits";
  }
  if (has(["amt", "amount", "qty", "quantity"])) return "digits";
  if (has(["name", "fullname", "city", "state"])) return "name";
  if (has(["awb", "gcnum"])) return "code";
  return null;
}

/** gives the field the keyboard / capitalisation hints for its rule, and returns the rule */
export function prep(el: HTMLInputElement): string | null {
  const r = ruleFor(el);
  if (!r) return null;
  if (r === "phone") {
    el.setAttribute("inputmode", "tel");
    if (!el.getAttribute("maxlength")) el.setAttribute("maxlength", "16");
  }
  if (r === "digits") el.setAttribute("inputmode", "numeric");
  if (r === "name") {
    el.setAttribute("autocapitalize", "words");
    el.setAttribute("spellcheck", "false");
  }
  if (r === "code") el.setAttribute("autocapitalize", "characters");
  return r;
}

/* ---------- shared checks for submit-time validation (were window.RKForms) ---------- */
export function nameOk(v: unknown): boolean {
  const s = String(v || "").trim();
  return s.length >= 2 && !/\d/.test(s) && /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u.test(s);
}
export function phoneOk(v: unknown): boolean {
  const s = String(v || "").replace(/[\s()-]/g, "");
  return /^[6-9]\d{9}$/.test(s) || /^\+\d{8,15}$/.test(s);
}
export function emailOk(v: unknown): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || "").trim());
}
export function pinOk(v: unknown): boolean {
  return /^[1-9]\d{5}$/.test(String(v || ""));
}
