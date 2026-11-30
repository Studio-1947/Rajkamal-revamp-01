"use client";

import { useState } from "react";

/* Phones: the footer is collapsed to the logo, contact and Rajkamal's social links; this opens the rest and turns
   into "Show less" (styles in kt/styles.css; hidden on larger screens). The footer is server markup that
   public/kt/letters.js adds to, so its "is-more" class is set on the element directly. */
export function FooterMore() {
  const [more, setMore] = useState(false);
  return (
    <button
      type="button"
      className="footer-more"
      aria-expanded={more}
      onClick={(e) => {
        const b = e.currentTarget,
          on = !!b.closest(".site-footer")?.classList.toggle("is-more");
        setMore(on);
        if (!on) b.scrollIntoView({ block: "center", behavior: "smooth" });
      }}
    >
      <span>{more ? "Show less" : "Show more"}</span>
      <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
  );
}
