"use client";

/* The "Share" button in the detail pages' top bar (e-book, event). It hands the page's link to RKStore.share
   (public/kt/mobile-nav.js: the phone's share sheet, else copy the link). With no `share` (unknown id) it does nothing,
   as on the static pages. */

interface ShareData {
  title: string;
  text: string;
}

type ShareStore = { share?(d: ShareData & { url: string }): void };

export function ShareButton({ id, label, share }: { id: string; label: string; share: ShareData | null }) {
  return (
    <button
      type="button"
      className="pd-share"
      id={id}
      aria-label={label}
      onClick={() => {
        if (share) (window.RKStore as ShareStore | undefined)?.share?.({ ...share, url: location.href });
      }}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 10.6 6.8-3.2M8.6 13.4l6.8 3.2" /></svg>
      <span>Share</span>
    </button>
  );
}
