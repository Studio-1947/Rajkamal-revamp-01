"use client";

import { WA_ICON } from "./icons";
import { setMenu, usePhoneNav } from "./phone-nav";

/** the header's main links (All Books has no page of its own in the header, where it opens the genre menu) */
const LINKS: [label: string, href: string][] = [
  ["All Books", "/books/?g=all"],
  ["Authors", "/authors/"],
  ["E-Books", "/ebooks/"],
  ["Publications", "/publications/"],
  ["Catalogue", "/catalogues/"],
  ["Events", "/events/"],
];

/** The phone burger menu panel (inside the header, opened by the burger in <HeaderIcons />). */
export function MobileMenu() {
  const { menu } = usePhoneNav();
  return (
    <div
      className="mobile-menu"
      id="mobileMenu"
      hidden={!menu}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setMenu(false);
      }}
    >
      <ul className="mobile-menu__links">
        {LINKS.map(([label, href]) => (
          <li key={href}>
            <a href={href}>
              {label}
              <span aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mobile-menu__actions">
        <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="mobile-menu__action">
          {WA_ICON}
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
