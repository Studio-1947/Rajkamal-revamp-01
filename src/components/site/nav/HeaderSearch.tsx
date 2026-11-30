"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PHONE, isSearchOpen, setMenu, setSearch, usePhoneNav } from "./phone-nav";

const noSubscribe = () => () => {};
const speech = () => window.SpeechRecognition || window.webkitSpeechRecognition;

/* The header search field. On phones it is an icon that expands on tap and collapses on blur / Escape / an outside
   tap / its ✕. The mic dictates into it (Web Speech API, where there is one). The rolling hint is <SiteChrome />'s. */
export function HeaderSearch() {
  const { search: open } = usePhoneNav();
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const rec = useRef<SpeechRecognitionLike | null>(null);
  const [listening, setListening] = useState(false);
  /* the server can't know: the mic is enabled there and in hydration, then disabled where there is no API */
  const micOk = useSyncExternalStore(noSubscribe, () => !!speech(), () => true);

  useEffect(() => {
    const el = input.current;
    if (!el) return;
    const blur = () =>
      setTimeout(() => {
        if (!box.current?.contains(document.activeElement)) setSearch(false);
      }, 150);
    el.addEventListener("blur", blur);
    return () => el.removeEventListener("blur", blur);
  }, []);

  const phone = () => window.matchMedia(PHONE).matches;

  const mic = (e: React.MouseEvent) => {
    e.preventDefault();
    const Rec = speech();
    if (!Rec) return;
    if (!rec.current) {
      const r = new Rec();
      r.lang = "hi-IN";
      r.interimResults = false;
      r.maxAlternatives = 1;
      r.addEventListener("result", (ev) => {
        const el = input.current;
        if (el) {
          el.value = (ev as SpeechRecognitionResultEventLike).results[0][0].transcript;
          el.dispatchEvent(new Event("input"));
          el.focus();
        }
      });
      r.addEventListener("end", () => setListening(false));
      r.addEventListener("error", () => setListening(false));
      rec.current = r;
    }
    if (listening) {
      rec.current.stop();
      return;
    }
    if (phone() && !isSearchOpen()) setSearch(true);
    setListening(true);
    try {
      rec.current.start();
    } catch {
      setListening(false);
    }
  };

  return (
    <div
      ref={box}
      className={"header-search" + (open ? " open" : "")}
      onClick={(e) => {
        if (!phone() || isSearchOpen()) return;
        e.preventDefault();
        setMenu(false);
        setSearch(true);
        input.current?.focus();
      }}
    >
      <svg className="search-icon" viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth={2}><circle cx={11} cy={11} r={7} /><path d="m21 21-4.3-4.3" /></svg>
      <div className="search-field">
        <input ref={input} type="search" id="searchInput" aria-label="Search" placeholder={open ? "Search books, authors…" : undefined} />
        <div className="search-scroll-text" id="searchScrollText" aria-hidden="true">
          <span className="search-static">Search by</span>
          <span className="search-scroll-window">
            <span className="search-scroll-track">
              <span>Books</span>
              <span>Authors</span>
              <span>Publishers</span>
            </span>
          </span>
        </div>
      </div>
      <button
        className={"mic-btn" + (listening ? " is-listening" : "")}
        aria-label="Voice search"
        title={micOk ? "Voice search" : "Voice search is not supported in this browser"}
        disabled={!micOk}
        onClick={mic}
      >
        <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2}><rect x={9} y={2} width={6} height={12} rx={3} /><path d="M5 10a7 7 0 0 0 14 0" /><path d="M12 19v3" /></svg>
      </button>
      <button className="search-submit" aria-label="Search">
        <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="#fff" strokeWidth="2.2"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
      </button>
      <button
        type="button"
        className="search-close"
        aria-label="Cancel search"
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          if (input.current) {
            input.current.value = "";
            input.current.blur();
          }
          setSearch(false);
        }}
      >
        <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
    </div>
  );
}
