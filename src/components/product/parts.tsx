import { Fragment } from "react";
import type { DetailRow, PersonView } from "@/lib/product";

/* Plain pieces of the book page (no state): icons, contributor name links, the "Book Details" rows.
   Same markup as public/books/product/product.js. */

export const ICONS = {
  cart: (
    <svg className="bk-btn__ic" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="9" cy="21" r="1.6" />
      <circle cx="18" cy="21" r="1.6" />
      <path d="M1 1h3.2l2.6 13.4a2 2 0 0 0 2 1.6h9.4a2 2 0 0 0 2-1.6L22 6H6" />
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  ),
  bolt: (
    <svg className="bk-btn__ic" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />
    </svg>
  ),
  ship: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </svg>
  ),
  orig: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  ret: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12a8 8 0 1 0 2.3-5.6" />
      <path d="M4 4v4h4" />
    </svg>
  ),
  free: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M3 11h18M12 7v13M12 7c-1.5-3-5-3-5-1s3 1 5 1zm0 0c1.5-3 5-3 5-1s-3 1-5 1z" />
    </svg>
  ),
  tag: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 12V4h8l10 10-8 8z" />
      <circle cx="7.5" cy="8.5" r="1.4" />
    </svg>
  ),
  share: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 10.6 6.8-3.2M8.6 13.4l6.8 3.2" />
    </svg>
  ),
  go: (
    <svg className="pd-person__go" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
};

export const extAttrs = (external: boolean) => (external ? { target: "_blank", rel: "noopener noreferrer" } : {});

/** "A, B": linked names where the live site knows the person */
export function NameLinks({ list }: { list: PersonView[] }) {
  return list.map((p, i) => (
    <Fragment key={i}>
      {i > 0 && ", "}
      {p.href ? (
        <a className="pd-author__link" href={p.href} {...extAttrs(p.external)}>
          {p.name}
        </a>
      ) : (
        p.name
      )}
    </Fragment>
  ));
}

/** The "Book Details" rows of one format */
export function DetailRows({ rows }: { rows: DetailRow[] }) {
  return rows.map((r) => (
    <div key={r.label}>
      <dt>{r.label}</dt>
      <dd>{"people" in r ? <NameLinks list={r.people} /> : r.text}</dd>
    </div>
  ));
}

/** The share button's markup (the click is wired up by the page when the book exists) */
export function ShareButton({ onClick }: { onClick?: () => void }) {
  return (
    <button type="button" className="pd-share" id="pdShare" aria-label="Share this book" onClick={onClick}>
      {ICONS.share}
      <span>Share</span>
    </button>
  );
}
