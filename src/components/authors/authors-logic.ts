/* The Authors directory's rules (ported from public/authors/authors.js): the letter index, search, filters and
   sorting. Pure functions, used on the server (first render) and in the browser (after every change).

   Letter index — authors are often known by one name (दिनकर, निराला, रेणु…), so a letter matches ANY part of a name:
   the best-known name (data: `known` / `knownEn`), the first name, the last name and other parts. Within a letter the
   order is: best-known name, then first name, then last name, then the rest — and the card highlights the word that
   matched, so it's clear why the author is there. Filler middle names (कुमार, नाथ, लाल…) don't create entries.
   Words that start with a conjunct (श्री…, त्रि…, क्ष…, ज्ञा…) are listed under the conjunct and under its base letter. */

/** The fields of a RK_AUTHORS entry (public/authors/authors-data.js) that the directory uses. */
export interface AuthorRow {
  id: string;
  name: string;
  hi: string;
  known?: string;
  knownEn?: string;
  born: number;
  died?: number;
  role: string;
  place: string;
  works: string[];
  tags: string[];
  books: number;
}

/** [slug, label] from RK_AUTHOR_TAGS */
export type AuthorTag = [string, string];

export type Alphabet = "hi" | "en";

export interface DirectoryState {
  tag: string;
  q: string;
  sort: string;
  ab: Alphabet;
  letter: string;
}

export const HI = ["अ", "आ", "इ", "ई", "उ", "ऊ", "ऋ", "ए", "ऐ", "ओ", "औ", "क", "ख", "ग", "घ", "ङ", "च", "छ", "ज", "झ", "ञ", "ट", "ठ", "ड", "ढ", "ण", "त", "थ", "द", "ध", "न",
  "प", "फ", "ब", "भ", "म", "य", "र", "ल", "व", "श", "ष", "स", "ह", "क्ष", "त्र", "ज्ञ", "श्र"];
export const EN = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const CONJ = ["क्ष", "त्र", "ज्ञ", "श्र"], VIRAMA = "्";
const FILLER: Record<Alphabet, string[]> = {
  hi: ["सिंह", "कुमार", "नाथ", "लाल", "चन्द्र", "चंद्र", "प्रसाद", "माधव"],
  en: ["singh", "kumar", "nath", "lal", "chandra", "prasad", "madhav"],
};

export const initials = (n: string) => n.replace(/'[^']*'/g, "").trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
export const years = (a: AuthorRow) => (a.died ? `${a.born}–${a.died}` : `b. ${a.born}`);

/** drop quotes and the nukta (ज़ → ज) */
export const clean = (w: string | undefined) => String(w || "").replace(/['"‘’“”().,]/g, "").replace(/़/g, "").trim();

function lettersOf(word: string, ab: Alphabet): string[] {
  const w = clean(word);
  if (!w) return [];
  if (ab === "en") return /[a-z]/i.test(w[0]) ? [w[0].toUpperCase()] : [];
  const out = [w[0]];
  if (w[1] === VIRAMA && CONJ.indexOf(w[0] + VIRAMA + w[2]) >= 0) out.unshift(w[0] + VIRAMA + w[2]);
  return out;
}

/** a name part and its rank: 0 best-known name · 1 first name · 2 last name · 3 other */
export interface Hit {
  w: string;
  rank: number;
}

function parts(a: AuthorRow, ab: Alphabet): Hit[] {
  const full = ab === "en" ? a.name : a.hi, known = clean(ab === "en" ? a.knownEn : a.known);
  const words = full.split(/\s+/).map(clean).filter(Boolean), out: Hit[] = [];
  words.forEach((w, i) => {
    const rank = known && w === known ? 0 : i === 0 ? 1 : i === words.length - 1 ? 2 : 3;
    if (rank === 3 && FILLER[ab].indexOf(ab === "en" ? w.toLowerCase() : w) >= 0) return;
    out.push({ w, rank });
  });
  if (known && !out.some((p) => p.w === known)) out.push({ w: known, rank: 0 });
  return out;
}

/** the best-ranked name part of this author that starts with the letter */
export function hit(a: AuthorRow, letter: string, ab: Alphabet): Hit | null {
  let best: Hit | null = null;
  for (const p of parts(a, ab)) if (lettersOf(p.w, ab).indexOf(letter) >= 0 && (!best || p.rank < best.rank)) best = p;
  return best;
}

const sortKey = (a: AuthorRow, ab: Alphabet) => clean(ab === "en" ? a.knownEn || a.name : a.known || a.hi);
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9ऀ-ॿ]+/g, " ");

/** The state from the query string (?tag= &q= &sort= &ab=en &l=), checked as the static page did. */
export function stateFromQuery(get: (k: string) => string | null, tags: AuthorTag[]): DirectoryState {
  const s: DirectoryState = {
    tag: get("tag") || "all",
    q: get("q") || "",
    sort: get("sort") || "az",
    ab: get("ab") === "en" ? "en" : "hi",
    letter: get("l") || "",
  };
  if (s.tag !== "all" && !tags.some((t) => t[0] === s.tag)) s.tag = "all";
  if ((s.ab === "en" ? EN : HI).indexOf(s.letter) < 0) s.letter = "";
  if (s.sort === "az" && s.ab === "en") s.sort = "az-en";
  return s;
}

/** The query string for a state (what the static page put in the URL with history.replaceState). */
export function queryOf(s: DirectoryState): string {
  const p = new URLSearchParams();
  if (s.tag !== "all") p.set("tag", s.tag);
  if (s.q.trim()) p.set("q", s.q.trim());
  if (s.sort !== "az") p.set("sort", s.sort);
  if (s.ab === "en") p.set("ab", "en");
  if (s.letter) p.set("l", s.letter);
  return p.toString();
}

export interface Row {
  a: AuthorRow;
  h: Hit | null;
}

/** The authors to show, in order, each with the name part that matched the chosen letter. */
export function selectRows(authors: AuthorRow[], s: DirectoryState): Row[] {
  const needle = norm(s.q).trim(), ab = s.ab, L = s.letter;
  const rows: Row[] = [];
  for (const a of authors) {
    if (s.tag !== "all" && a.tags.indexOf(s.tag) < 0) continue;
    if (needle && norm([a.name, a.hi, a.known || "", a.knownEn || "", a.role, a.place, a.works.join(" ")].join(" ")).indexOf(needle) < 0) continue;
    const h = L ? hit(a, L, ab) : null;
    if (L && !h) continue;
    rows.push({ a, h });
  }
  const loc = ab === "en" ? "en" : "hi";
  rows.sort((x, y) => {
    if (L) return (x.h!.rank - y.h!.rank) || x.h!.w.localeCompare(y.h!.w, loc) || sortKey(x.a, ab).localeCompare(sortKey(y.a, ab), loc);
    if (s.sort === "books") return y.a.books - x.a.books;
    if (s.sort === "born") return x.a.born - y.a.born;
    const k: Alphabet = s.sort === "az-en" ? "en" : "hi";
    return sortKey(x.a, k).localeCompare(sortKey(y.a, k), k);
  });
  return rows;
}

/** "Poet, lyricist & filmmaker" → ["Poet", "Lyricist", "Filmmaker"] */
export const roles = (role: string) =>
  String(role || "").split(/\s*,\s*|\s+&\s+/).filter(Boolean).map((r) => r.charAt(0).toUpperCase() + r.slice(1));

/** The name split on spaces, with the word that matched the letter marked (only its first occurrence). */
export function nameTokens(full: string, h: Hit | null): { t: string; mark: boolean }[] {
  if (!h) return [{ t: full, mark: false }];
  let done = false;
  return full.split(/(\s+)/).map((t) => {
    if (!done && clean(t) === h.w) {
      done = true;
      return { t, mark: true };
    }
    return { t, mark: false };
  });
}
