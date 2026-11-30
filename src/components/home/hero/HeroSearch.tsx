"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { formatPrice } from "@/lib/format";
import type { SearchEntry } from "@/lib/types";

const noSubscribe = () => () => {};

const productUrl = (x: SearchEntry) =>
  `/books/product/?id=${encodeURIComponent(x.id)}&c=${encodeURIComponent(x.collection)}&from=home`;

/** up to 6 books whose title, author, category or publisher contains the query (2+ characters) */
function find(index: SearchEntry[], v: string): SearchEntry[] {
  v = v.trim().toLowerCase();
  if (v.length < 2) return [];
  const out: SearchEntry[] = [];
  for (const x of index) {
    if (x.hay.includes(v)) out.push(x);
    if (out.length === 6) break;
  }
  return out;
}

/** The hero's search pill: live results from the catalogue, Enter opens the top result, optional voice search. */
export function HeroSearch({ index }: { index: SearchEntry[] }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  /* voice search where the browser has it (Chrome, Safari); otherwise the mic button is hidden */
  const voice = useSyncExternalStore(
    noSubscribe,
    () => !!(window.SpeechRecognition || window.webkitSpeechRecognition),
    () => true,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recRef = useRef<SpeechRecognitionLike | null>(null);

  const results = useMemo(() => find(index, query), [index, query]);
  const showResults = open && query.trim().length >= 2;

  useEffect(() => {
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Rec) return;
    const rec = new Rec();
    rec.lang = "hi-IN";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.addEventListener("result", (e) => {
      setQuery((e as SpeechRecognitionResultEventLike).results[0][0].transcript);
      setOpen(true);
      inputRef.current?.focus();
    });
    rec.addEventListener("end", () => setListening(false));
    rec.addEventListener("error", () => setListening(false));
    recRef.current = rec;
    return () => rec.stop();
  }, []);

  /* a click anywhere else closes the results */
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!formRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const toggleMic = () => {
    const rec = recRef.current;
    if (!rec) return;
    if (listening) {
      rec.stop();
      return;
    }
    setListening(true);
    try {
      rec.start();
    } catch {
      setListening(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (results.length) location.href = productUrl(results[0]);
    else setOpen(true);
  };

  return (
    <form className="hv-search hv-reveal" id="hvSearch" role="search" autoComplete="off" style={{ "--d": "0s" } as React.CSSProperties} ref={formRef} onSubmit={submit}>
      <div className="hv-search__pill">
        <svg className="hv-search__ic" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <span className="hv-field">
          <input
            ref={inputRef}
            id="hvQ"
            type="search"
            placeholder=" "
            aria-label="Search by title, author, publisher or category"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setQuery("");
                setOpen(false);
              }
            }}
          />
          {/* rolling hint: hidden by CSS once the field has text (:placeholder-shown) */}
          <span className="hv-ph" aria-hidden="true">
            Search by{" "}
            <span className="hv-ph__win">
              <span className="hv-ph__track">
                <span>Title</span>
                <span>Author</span>
                <span>Publisher</span>
                <span>Category</span>
                <span>Title</span>
              </span>
            </span>
          </span>
        </span>
        <button
          type="button"
          className={"hv-mic" + (listening ? " is-listening" : "")}
          aria-label="Voice search"
          title="Voice search"
          hidden={!voice}
          onClick={toggleMic}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="9" y="2" width="6" height="12" rx="3" />
            <path d="M5 10a7 7 0 0 0 14 0" />
            <path d="M12 19v3" />
          </svg>
        </button>
        <button type="submit" className="hv-go" aria-label="Search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      <div className="hv-results" hidden={!showResults}>
        {results.length ? (
          results.map((x) => (
            <a key={x.id} href={productUrl(x)}>
              <img src={`/books/covers/${x.id}.jpg`} alt="" width={34} height={50} />
              <span>
                <b>{x.title}</b>
                <i>
                  {x.author} · {formatPrice(x.price)}
                </i>
              </span>
            </a>
          ))
        ) : (
          <p>No matching books in this sample catalogue.</p>
        )}
      </div>
    </form>
  );
}
