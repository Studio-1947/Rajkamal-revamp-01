/* The sign-in screens' icons (as in public/auth/auth.js). */

const line = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
const small = { viewBox: "0 0 24 24", width: 18, height: 18, strokeWidth: 2, ...line } as const;
const big = { viewBox: "0 0 24 24", width: 30, height: 30, ...line } as const;

export const I = {
  phone: <svg {...small}><rect x="6" y="2" width="12" height="20" rx="2.5" /><path d="M11 18h2" /></svg>,
  mail: <svg {...small}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>,
  eye: <svg {...small}><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>,
  ok: <svg {...big} strokeWidth="2.4"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>,
  warn: (
    <svg {...big} strokeWidth="2.2">
      <path d="M12 8v5" /><circle cx="12" cy="16.5" r=".8" fill="currentColor" />
      <path d="M10.3 3.8 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.8a2 2 0 0 0-3.4 0z" />
    </svg>
  ),
  inbox: <svg {...big} strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>,
  track: (
    <svg {...small}>
      <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" />
    </svg>
  ),
  heart: (
    <svg {...small}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  ),
  bolt: <svg {...small}><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" /></svg>,
};
