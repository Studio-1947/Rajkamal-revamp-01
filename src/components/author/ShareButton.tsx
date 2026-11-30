"use client";

/* The "Share" button in a detail page's top bar (author, imprint). Shares through window.RKStore.share
   (public/kt/mobile-nav.js: the native share sheet, or a copy-link fallback) with the page's current URL.
   Without `share` (unknown id) it does nothing, like the static pages, which only wired it up for a known id. */

interface SharePayload {
  title: string;
  text?: string;
}

type StoreWithShare = { share?(data: SharePayload & { url: string }): void };

export function ShareButton({ id, label, share }: { id: string; label: string; share?: SharePayload }) {
  const onClick = share
    ? () => (window.RKStore as StoreWithShare | undefined)?.share?.({ ...share, url: location.href })
    : undefined;
  return (
    <button type="button" className="pd-share" id={id} aria-label={label} onClick={onClick}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m8.6 10.6 6.8-3.2M8.6 13.4l6.8 3.2" />
      </svg>
      <span>Share</span>
    </button>
  );
}
