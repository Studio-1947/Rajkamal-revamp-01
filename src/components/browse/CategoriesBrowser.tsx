"use client";

import { useEffect, useRef, useState } from "react";
import type { GenreTheme } from "@/lib/browse";

/* Categories: every genre, grouped into the All Books menu's themes, with search (was public/categories/categories.js).
   On phones each theme is a fold (one open at a time, the first one to start with); on larger screens browse.css shows
   them all open. */

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const themeId = (name: string) => "cg-" + slug(name);

function Highlight({ name, searchKey, q }: { name: string; searchKey: string; q: string }) {
  const i = q ? searchKey.indexOf(q) : -1;
  if (i < 0) return <span>{name}</span>;
  return (
    <span>
      {name.slice(0, i)}
      <mark>{name.slice(i, i + q.length)}</mark>
      {name.slice(i + q.length)}
    </span>
  );
}

export function CategoriesBrowser({ themes, total }: { themes: GenreTheme[]; total: number }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(themes[0] ? themeId(themes[0].name) : null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const q = query.trim().toLowerCase();

  /* a #cg-… hash opens that theme instead of the first */
  useEffect(() => {
    const id = location.hash.slice(1);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the hash is only known in the browser
    if (themes.some((t) => themeId(t.name) === id)) setOpen(id);
  }, [themes]);

  const visible = themes.map((t) => t.items.filter((g) => !q || g.key.includes(q)));
  const shown = visible.reduce((s, v) => s + v.length, 0);

  function toggle(id: string) {
    const on = open !== id;
    setOpen(on ? id : null);
    if (on && window.matchMedia("(max-width: 720px)").matches)
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "smooth" }), 60);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== "Enter") return;
    const first = wrapRef.current?.querySelector<HTMLAnchorElement>("li:not([hidden]) .cg-link");
    if (first && query.trim()) location.href = first.href;
  }

  return (
    <>
      <header className="bk-head"><p className="bk-eyebrow">Browse</p><h1 className="bk-title">Categories</h1><p className="bk-count" id="cgCount">{q ? `${shown} of ${total} categories` : `${total} categories in ${themes.length} themes`}</p></header>
      <div className="au-tools" role="search"><label className="au-search"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg><input type="search" id="cgSearch" placeholder="Search 142 categories" aria-label="Search categories" autoComplete="off" onChange={(e) => setQuery(e.target.value)} onKeyDown={onKeyDown} /></label></div>
      <nav className="au-chips" id="cgJump" aria-label="Jump to a theme" hidden={!!q}>
        {themes.map((t) => (
          <a key={t.name} className="au-chip" href={"#" + themeId(t.name)} onClick={() => setOpen(themeId(t.name))}>{t.name} <i>{t.items.length}</i></a>
        ))}
      </nav>
      <div id="cgThemes" className={q ? "is-filtering" : undefined} ref={wrapRef}>
        {themes.map((t, ti) => {
          const id = themeId(t.name), isOpen = open === id;
          return (
            <section key={t.name} className={isOpen ? "cg-theme is-open" : "cg-theme"} id={id} hidden={visible[ti].length === 0}>
              <h2><button type="button" className="cg-fold" aria-expanded={isOpen} onClick={() => toggle(id)}><b>{t.name}</b><span>{t.items.length}</span><svg className="cg-fold__chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button></h2>
              <ul className="cg-list">
                {t.items.map((g) => (
                  <li key={g.slug} hidden={!!q && !g.key.includes(q)}><a className="cg-link" href={"/books/?g=" + encodeURIComponent(g.slug)} data-key={g.key}><Highlight name={g.name} searchKey={g.key} q={q} /><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></a></li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <p className="au-empty" id="cgEmpty" hidden={shown > 0}>No category matches that. <a href="/books/?g=all">Browse all books</a></p>
    </>
  );
}
