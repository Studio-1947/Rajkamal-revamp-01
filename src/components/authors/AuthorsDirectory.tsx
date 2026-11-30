"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { AuthorCard } from "./AuthorCard";
import { EN, HI, hit, queryOf, selectRows, type Alphabet, type AuthorRow, type AuthorTag, type DirectoryState } from "./authors-logic";

/* Authors directory (ported from public/authors/authors.js): search, "what they write" chips, sorting and the letter
   index (every Hindi letter, or A–Z). The state is React state, mirrored into the URL (?tag= &q= &sort= &ab=en &l=)
   like the static page did. Server-rendered with the state read from the URL, so the HTML already has the listing. */

const SEARCH_DELAY = 80;

export function AuthorsDirectory({ authors, tags, initial }: { authors: AuthorRow[]; tags: AuthorTag[]; initial: DirectoryState }) {
  const [state, setState] = useState<DirectoryState>(initial);
  const [typed, setTyped] = useState(initial.q); // the search box; state.q follows it after a short pause
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const { tag, sort, ab, letter: L } = state;
  const en = ab === "en";
  const rows = useMemo(() => selectRows(authors, state), [authors, state]);
  const total = authors.length;
  const filtered = tag !== "all" || !!state.q.trim() || !!L;
  const chips = useMemo(
    () => [["all", "All"] as AuthorTag, ...tags].map(([id, label]) => ({ id, label, n: id === "all" ? total : authors.filter((a) => a.tags.indexOf(id) >= 0).length })),
    [authors, tags, total],
  );
  const letters = useMemo(() => (en ? EN : HI).map((l) => ({ l, n: authors.filter((a) => hit(a, l, ab)).length })), [authors, ab, en]);

  /* the URL follows the state */
  useEffect(() => {
    const qs = queryOf(state);
    try {
      window.history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""));
    } catch {}
  }, [state]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const update = (patch: Partial<DirectoryState>) => setState((s) => ({ ...s, ...patch }));
  const pickScript = (next: Alphabet) => {
    if (next === ab) return;
    setState((s) => ({ ...s, ab: next, letter: "", sort: s.sort === "az" || s.sort === "az-en" ? (next === "en" ? "az-en" : "az") : s.sort }));
  };
  const onType = (v: string) => {
    setTyped(v);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => update({ q: v }), SEARCH_DELAY);
  };
  const reset = () => {
    clearTimeout(timer.current);
    setTyped("");
    update({ tag: "all", q: "", letter: "" });
    inputRef.current?.focus();
  };

  return (
    <>
      <header className="bk-head au-head">
        <p className="bk-eyebrow">Rajkamal Prakashan</p>
        <h1 className="bk-title">Authors</h1>
        <p className="bk-count" id="auCount">
          {filtered ? `${rows.length} of ${total} authors` : `${total} featured authors`}
        </p>
      </header>
      <StickyTools>
        <label className="au-search">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
          <input
            ref={inputRef}
            type="search"
            id="auSearch"
            placeholder="Search authors — English or हिंदी"
            aria-label="Search authors"
            autoComplete="off"
            value={typed}
            onChange={(e) => onType(e.target.value)}
            onKeyDown={(e) => {
              /* Enter with exactly one author shown opens their page (still a static page, so not the router) */
              // eslint-disable-next-line @next/next/no-location-assign-relative-destination
              if (e.key === "Enter" && rows.length === 1) location.href = `/authors/author/?id=${encodeURIComponent(rows[0].a.id)}`;
            }}
          />
        </label>
        <label className="au-sort">
          <span>Sort</span>
          <select
            id="auSort"
            aria-label="Sort authors"
            value={sort}
            disabled={!!L}
            title={L ? "Sorted by the matching name while a letter is chosen" : ""}
            onChange={(e) => update({ sort: e.target.value })}
          >
            <option value="az">Name अ–ज्ञ</option>
            <option value="az-en">Name A–Z</option>
            <option value="books">Most books</option>
            <option value="born">Earliest born</option>
          </select>
        </label>
      </StickyTools>
      <div className="au-chips" id="auChips" role="group" aria-label="Filter by what they write">
        {chips.map((c) => (
          <button key={c.id} type="button" className="au-chip" data-tag={c.id} aria-pressed={c.id === tag} onClick={() => update({ tag: c.id })}>
            {c.label} <i>{c.n}</i>
          </button>
        ))}
      </div>
      <LetterIndex
        ab={ab}
        letter={L}
        openForLetter={!!initial.letter}
        onScript={pickScript}
        letters={
          <div className="au-letters" id="auLetters" role="group" aria-label={en ? "Filter by letter, A to Z" : "Filter by Hindi letter"}>
            <button type="button" className="au-letter au-letter--all" data-l="" aria-pressed={!L} onClick={() => update({ letter: "" })}>
              All
            </button>
            {letters.map(({ l, n }) => (
              <button
                key={l}
                type="button"
                className="au-letter"
                data-l={l}
                aria-pressed={L === l}
                title={n ? `${n}${n === 1 ? " author" : " authors"}` : "No authors"}
                disabled={!n}
                lang={en ? undefined : "hi"}
                onClick={() => update({ letter: L === l ? "" : l })}
              >
                {l}
              </button>
            ))}
          </div>
        }
        hint={
          L ? (
            <>
              <b lang={en ? undefined : "hi"}>{L}</b>
              {` — ${rows.length}${rows.length === 1 ? " author" : " authors"} with a name starting with this letter. The name they're best known by comes first; the matching word is marked.`}
            </>
          ) : en ? (
            <>
              {"Pick a letter — it matches any part of a name, so Ramdhari Singh 'Dinkar' is under "}<b>D</b>{" and "}<b>R</b>.
            </>
          ) : (
            <>
              {"Pick a letter — it matches any part of a name, so "}<span lang="hi">{"रामधारी सिंह 'दिनकर'"}</span>{" is under "}<b lang="hi">द</b>{" and "}<b lang="hi">र</b>.
            </>
          )
        }
      />
      <div className="au-grid" id="auGrid" aria-live="polite">
        {rows.map((r) => (
          <AuthorCard key={r.a.id} a={r.a} h={r.h} en={en} />
        ))}
      </div>
      <p className="au-empty" id="auEmpty" hidden={rows.length > 0}>
        No author matches that.{" "}
        <button type="button" id="auReset" onClick={reset}>
          Clear filters
        </button>
      </p>
    </>
  );
}

/** Search + sort stay pinned under the nav while you scroll (.is-stuck, --au-top = the nav's height). */
function StickyTools({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const tools = ref.current, header = document.getElementById("siteHeader");
    if (!tools) return;
    let raf = 0;
    const navH = () => (header && getComputedStyle(header).display !== "none" ? header.getBoundingClientRect().height : 0);
    const check = () => {
      raf = 0;
      const t = navH();
      setTop(t);
      setStuck(window.scrollY > 40 && tools.getBoundingClientRect().top <= t + 1);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", check);
    check();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", check);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className={stuck ? "au-tools is-stuck" : "au-tools"} role="search" style={{ "--au-top": `${top}px` } as CSSProperties}>
      {children}
    </div>
  );
}

const INDEX_KEY = "rk-au-index";

/** "Browse by name": the alphabet switch and the letters. The panel can be hidden / shown; the choice is remembered,
    phones start with it hidden, and arriving with ?l=… shows it. */
function LetterIndex({
  ab,
  letter,
  openForLetter,
  onScript,
  letters,
  hint,
}: {
  ab: Alphabet;
  letter: string;
  openForLetter: boolean;
  onScript: (ab: Alphabet) => void;
  letters: React.ReactNode;
  hint: React.ReactNode;
}) {
  const [open, setOpen] = useState(true); // the server render (and the static page's markup) has it open

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(INDEX_KEY);
    } catch {}
    const on = openForLetter || (saved ? saved === "open" : !window.matchMedia("(max-width: 720px)").matches);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the saved choice is only known in the browser
    setOpen(on);
  }, [openForLetter]);

  /* lets the chip strip (src/components/strip) re-measure the letter row */
  useEffect(() => {
    window.dispatchEvent(new Event("resize"));
  }, [open]);

  const toggle = () => {
    const on = !open;
    setOpen(on);
    try {
      localStorage.setItem(INDEX_KEY, on ? "open" : "closed");
    } catch {}
  };

  return (
    <section className={open ? "au-index" : "au-index is-closed"} id="auIndex" aria-label="Browse authors by letter">
      <div className="au-index__head">
        <h2>
          Browse by name{" "}
          {/* the chosen letter stays visible in the header, even when the panel is hidden */}
          <span className="au-index__now" id="auIndexNow" hidden={!letter} lang={ab === "hi" ? "hi" : undefined}>
            {letter}
          </span>
        </h2>
        <div className="au-script" id="auScript" role="group" aria-label="Alphabet">
          <button type="button" data-ab="hi" aria-pressed={ab === "hi"} lang="hi" onClick={() => onScript("hi")}>
            अ आ इ
          </button>
          <button type="button" data-ab="en" aria-pressed={ab === "en"} onClick={() => onScript("en")}>
            A B C
          </button>
        </div>
        <button type="button" className="au-index__toggle" id="auIndexToggle" aria-expanded={open} aria-controls="auIndexBody" onClick={toggle}>
          <span>{open ? "Hide" : "Show"}</span>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 15 6-6 6 6" /></svg>
        </button>
      </div>
      <div className="au-index__body" id="auIndexBody" hidden={!open}>
        {letters}
        <p className="au-index__hint" id="auHint">
          {hint}
        </p>
      </div>
    </section>
  );
}
