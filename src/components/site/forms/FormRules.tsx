"use client";

import { useEffect } from "react";
import { prep, RULES, SKIP_TYPES, type Rule } from "./rules";

/** Site-wide per-field input rules (was public/kt/forms.js; the rules are in ./rules). Listens on the document in the
 *  capture phase, so it filters a field before the page's own handlers (React's onChange included) see the value,
 *  and covers every input on the page, including ones that appear later in drawers, sheets and popups. */
export function FormRules() {
  useEffect(() => {
    const field = (t: EventTarget | null) => (t instanceof HTMLInputElement ? t : null);

    /* prevent invalid characters before they even appear */
    const onBeforeInput = (e: InputEvent) => {
      const el = field(e.target);
      if (!el || !e.data) return;
      const r = prep(el);
      if (!r) return;
      if ((r === "name" && /\d/.test(e.data)) || (r === "digits" && /\D/.test(e.data)) || (r === "phone" && /[^\d+]/.test(e.data))) e.preventDefault();
    };

    /* keydown fallback */
    const onKeyDown = (e: KeyboardEvent) => {
      const el = field(e.target);
      if (!el || e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
      const r = prep(el);
      if (!r) return;
      if ((r === "name" && /[0-9]/.test(e.key)) || (r === "digits" && !/[0-9]/.test(e.key)) || (r === "phone" && !/[0-9+]/.test(e.key))) e.preventDefault();
    };

    /* whatever got in anyway (paste, autofill, drop): rewrite it, keeping the caret where the person was typing */
    const onInput = (e: Event) => {
      const el = field(e.target);
      if (!el || SKIP_TYPES.test(el.type)) return;
      const r = prep(el);
      if (!r || !Object.hasOwn(RULES, r)) return;
      const before = el.value,
        after = RULES[r as Rule](before, el);
      if (after === before) return;
      const pos = el.selectionStart,
        cut = before.length - after.length;
      el.value = after;
      try {
        const p = Math.max(0, (pos || after.length) - cut);
        el.setSelectionRange(p, p);
      } catch {}
    };

    /* set inputmode / maxlength up front so phones show the right keyboard */
    const scan = (root: ParentNode) =>
      root.querySelectorAll("input").forEach((el) => {
        if (!SKIP_TYPES.test(el.type)) prep(el);
      });

    document.addEventListener("beforeinput", onBeforeInput, true);
    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("input", onInput, true);
    scan(document);
    const mo = new MutationObserver((ms) =>
      ms.forEach((m) =>
        m.addedNodes.forEach((n) => {
          if (n.nodeType === 1) scan(n as Element);
        }),
      ),
    );
    mo.observe(document.documentElement, { childList: true, subtree: true });
    return () => {
      document.removeEventListener("beforeinput", onBeforeInput, true);
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("input", onInput, true);
      mo.disconnect();
    };
  }, []);
  return null;
}
