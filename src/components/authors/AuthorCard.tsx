"use client";

import { useEffect, useRef, useState } from "react";
import { clean, initials, nameTokens, roles, years, type AuthorRow, type Hit } from "./authors-logic";

/* One author in the directory grid (markup as authors.js's card()). */

/** The photo; a missing one is dropped and the frame gets .no-img, which shows the initials instead (authors.css).
    The effect also catches photos that failed before React hydrated, when onError has already fired. */
function AuthorPhoto({ id, name }: { id: string; name: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  return (
    <span className={failed ? "au-photo no-img" : "au-photo"}>
      {!failed && (
        <img
          ref={ref}
          src={`/authors/photos/${id}.jpg?v=5`}
          alt=""
          width={960}
          height={1200}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
      <b aria-hidden="true">{initials(name)}</b>
    </span>
  );
}

/** the name, with the word that matched the chosen letter in <mark> */
function Name({ full, h }: { full: string; h: Hit | null }) {
  const toks = nameTokens(full, h);
  const i = toks.findIndex((t) => t.mark);
  if (i < 0) return <>{full}</>;
  const join = (from: number, to: number) => toks.slice(from, to).map((t) => t.t).join("");
  return (
    <>
      {join(0, i)}
      <mark className="au-hit">{toks[i].t}</mark>
      {join(i + 1, toks.length)}
    </>
  );
}

export function AuthorCard({ a, h, en }: { a: AuthorRow; h: Hit | null; en: boolean }) {
  const full = en ? a.name : a.hi;
  const shown = h && full.split(/\s+/).map(clean).indexOf(h.w) >= 0 ? h : null;
  return (
    <a className="au-card" href={`/authors/author/?id=${encodeURIComponent(a.id)}`}>
      <AuthorPhoto id={a.id} name={a.name} />
      <span className="au-body">
        <span className="au-name" lang={en ? undefined : "hi"} title={full}>
          <span>
            <Name full={full} h={shown} />
          </span>
        </span>
        {en && (
          <span className="au-hi" lang="hi">
            {a.hi}
          </span>
        )}
        <span className="au-roles">
          {roles(a.role).map((r, i) => (
            <span key={i} className="au-role">
              {r}
            </span>
          ))}
        </span>
        <span className="au-meta">
          <span>{years(a)}</span>
          <span>{`${a.books}${a.books === 1 ? " book" : " books"}`}</span>
        </span>
      </span>
    </a>
  );
}
