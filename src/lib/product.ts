import "server-only";
import { productHref, rowToCard } from "./catalogue";
import { loadGlobals } from "./legacy-data";
import type { BookCardData, CatalogueRow } from "./types";

/* Book page (/books/product/?id=<book>&c=<collection>&from=<page>): same rules as the old public/books/product/product.js.
   Data: catalogue row (books-data.js), description (books-detail.js), formats + contributors (books-formats.js). */

/* the data scripts the static page loaded, in its order (kt/book-card.js is the React <BookCard /> now) */
const FILES = [
  "books/books-data.js",
  "books/books-cats.js",
  "books/books-detail.js",
  "authors/authors-data.js",
  "publications/publications-data.js",
  "books/books-formats.js",
];

const OFFER_PAGES = /^(offers|kt[23]|mobile)$/;
const COVERS = "/books/covers/";

type Val = string | number | null | undefined;
/** [live-site id (null when unknown), name, photo URL] */
type RawPerson = [string | null, string, string];
interface RawFormat {
  t: string;
  p?: number | null;
  m?: number | null;
  isbn?: Val;
  ed?: Val;
  year?: Val;
  reprint?: Val;
  wt?: Val;
  dim?: Val;
  stock?: number | null;
  pub?: Val;
  publisher?: Val;
  def?: boolean;
  imgs?: string[];
  links?: [string, string][];
  missing?: boolean;
}
interface RawFormats {
  fmt?: RawFormat[];
  au?: RawPerson[];
  edr?: RawPerson[];
  tr?: RawPerson[];
  pages?: Val;
  lang?: Val;
  cats?: string[];
}
type RawDetail = Partial<Record<"desc" | "cat" | "fmt" | "isbn" | "ed" | "year" | "reprint" | "wt" | "dim" | "pages" | "lang", Val>> & {
  stock?: number;
};

/** A contributor, with where their name links to. */
export interface PersonView {
  name: string;
  /** our author page or the live one; null when the live site has no id for them (plain text) */
  href: string | null;
  /** href leaves this site */
  external: boolean;
  /** photo ("" = none) */
  img: string;
  initials: string;
}

/** A "Book Details" row: plain text, or contributor names */
export type DetailRow = { label: string; text: string } | { label: string; people: PersonView[] };

export interface FormatView {
  t: string;
  /** "Not available": shown greyed out, can't be picked */
  missing: boolean;
  p: number | null;
  m: number | null;
  /** % off the MRP (0 = none) */
  off: number;
  inStock: boolean;
  ebook: boolean;
  isbn: string;
  ed: string;
  /** the photos (the local cover when the live site has none) */
  imgs: string[];
  /** e-book store links */
  links: { kindle: boolean; href: string }[];
  details: DetailRow[];
}

export interface ProductData {
  id: string;
  title: string;
  crumbs: { homeHref: string; homeLabel: string; colHref: string; colName: string };
  /** the category list ("" when unknown); the chip shows its first entry */
  category: string;
  authors: PersonView[];
  /** contributor cards under "About Book" */
  people: { label: string; list: PersonView[] }[];
  /** "About Book" paragraphs (HTML: tags stripped, entities kept); null = placeholder text */
  desc: string[] | null;
  /** shown as pills when the book has only one format */
  lang: string;
  pages: string;
  formats: FormatView[];
  /** the format shown first */
  initial: number;
  /** the local cover, fallback for the live photos */
  cover: string;
}

export interface RelatedView {
  byAuthor: { title: string; cards: BookCardData[]; all: { href: string; external: boolean; text: string } | null } | null;
  collection: BookCardData[];
}

export type ProductView = { found: false; docTitle: string } | { found: true; docTitle: string; product: ProductData; related: RelatedView };

type Params = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const str = (v: Val) => (v == null ? "" : String(v));
const blank = (v: Val) => v == null || v === "";

const CORE = ["Paperback", "Hardcover", "E-Book"];
const coreName = (t: string) => (/^paperback/i.test(t) ? "Paperback" : /^hardcover/i.test(t) ? "Hardcover" : /e-?book/i.test(t) ? "E-Book" : null);
const isEbook = (f: RawFormat) => /e-?book/i.test(f.t);
const offOf = (f: RawFormat) => (f.m && f.p && f.m > f.p ? Math.round(((f.m - f.p) / f.m) * 100) : 0);
const inStockOf = (f: RawFormat) => isEbook(f) || f.stock == null || f.stock > 0;
const initials = (n: string) =>
  n
    .replace(/'[^']*'/g, "")
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

export function getProduct(params: Params): ProductView {
  const G = loadGlobals(FILES);
  const C = G.RK_COLLECTIONS ?? {};
  const D = (G.RK_DETAIL ?? {}) as Record<string, RawDetail>;
  const cats = G.RK_CATS ?? {};
  const ALLF = (G.RK_FORMATS ?? {}) as Record<string, RawFormats>;
  const OURS: Record<string, { id: string }> = {};
  for (const a of (G.RK_AUTHORS ?? []) as { id: string; src: string }[]) OURS[a.src] = a;

  const id = one(params.id) ?? null;
  const from = one(params.from) || "home";
  const cslug = one(params.c) ?? null;

  let found: CatalogueRow | null = null;
  let foundCol = "";
  for (const k of Object.keys(C)) for (const b of C[k].books) if (!found && b[4] === id) [found, foundCol] = [b, k];
  if (!found || id == null) return { found: false, docTitle: "Book" };

  const F: RawFormats = ALLF[id] ?? {};
  const d: RawDetail = D[id] ?? {};
  const title = found[0];
  const slug = cslug != null && Object.hasOwn(C, cslug) ? cslug : foundCol;
  const col = C[slug];

  /* ---- formats: the live page's variants; without data, one format built from the catalogue row ---- */
  const formats: RawFormat[] =
    F.fmt && F.fmt.length
      ? F.fmt.slice()
      : [
          {
            t: str(d.fmt) || "Paperback",
            p: found[2],
            m: found[3] ? Math.round(found[2] / (1 - found[3] / 100)) : null,
            isbn: d.isbn,
            ed: d.ed,
            year: d.year,
            reprint: d.reprint,
            wt: d.wt,
            dim: d.dim ? String(d.dim).split(",").filter(Boolean).join(" × ") : null,
            stock: d.stock,
            pub: "Rajkamal Prakashan",
            publisher: "Rajkamal Prakashan",
          },
        ];
  /* open on the format the catalogue (and cart) price refers to, else the live default */
  const price = found[2];
  const cur = formats.filter((f) => f.p && Math.abs(f.p - price) < 0.6)[0] || formats.filter((f) => f.def)[0] || formats[0];
  /* Paperback · Hardcover · E-Book are always offered (in that order); one the book doesn't come in shows greyed out as
     "Not available". Magazines / text books / combos keep just their own format. */
  if (formats.some((f) => coreName(f.t)))
    for (const n of CORE) if (!formats.some((f) => coreName(f.t) === n)) formats.push({ t: n, missing: true });
  const rank = (f: RawFormat) => {
    const x = CORE.indexOf(coreName(f.t) ?? "");
    return x < 0 ? 9 : x;
  };
  formats.sort((a, b) => rank(a) - rank(b));

  /* ---- contributors: our author pages for the 20 featured authors, otherwise the live author page ---- */
  const person = (p: RawPerson): PersonView => {
    const ours = p[0] != null ? OURS[p[0]] : undefined;
    return {
      name: p[1],
      href: p[0] ? (ours ? "/authors/author/?id=" + encodeURIComponent(ours.id) : "https://www.rajkamalprakashan.com/authors/" + encodeURIComponent(p[0])) : null,
      external: !ours,
      img: ours ? "/authors/photos/" + ours.id + ".jpg?v=4" : p[2] || "",
      initials: initials(p[1]),
    };
  };
  const rawAuthors: RawPerson[] =
    F.au && F.au.length
      ? F.au
      : String(found[1] || "")
          .split(/\s*,\s*/)
          .filter(Boolean)
          .map((n): RawPerson => [null, n, ""]);
  const authors = rawAuthors.map(person);
  const editors = (F.edr ?? []).map(person);
  const translators = (F.tr ?? []).map(person);

  const category = (F.cats && F.cats.length ? F.cats.join(", ") : "") || str(d.cat) || cats[id] || "";
  const pages = F.pages || d.pages;
  const lang = F.lang || d.lang;

  const details = (f: RawFormat): DetailRow[] => {
    const rows: [string, Val | PersonView[]][] = [
      ["Author", authors.length ? authors : null],
      ["Editor", editors.length ? editors : null],
      ["Translator", translators.length ? translators : null],
      ["Format", f.t],
      ["ISBN-13", f.isbn],
      ["Publication", f.pub],
      ["Publisher", f.publisher],
      ["Edition", f.ed],
      ["Pages", pages],
      ["Language", lang],
      ["Category", category],
      ["Publication Year", f.year],
      ["Reprint Year", f.reprint],
      ["Weight", f.wt ? f.wt + " g" : null],
      ["Dimensions", f.dim ? f.dim + " cm" : null],
    ];
    return rows
      .filter(([, v]) => !(Array.isArray(v) ? v.map((p) => p.name).join(", ") === "" : blank(v)))
      .map(([label, v]) => (Array.isArray(v) ? { label, people: v } : { label, text: str(v) }));
  };

  const cover = COVERS + id + ".jpg";
  const formatViews: FormatView[] = formats.map((f) => ({
    t: f.t,
    missing: !!f.missing,
    p: f.p ?? null,
    m: f.m ?? null,
    off: offOf(f),
    inStock: inStockOf(f),
    ebook: isEbook(f),
    isbn: str(f.isbn),
    ed: str(f.ed),
    imgs: f.imgs && f.imgs.length ? f.imgs.slice() : [cover],
    links: (f.links ?? []).map((l) => ({ kindle: /kindle/i.test(l[0]), href: l[1] })),
    details: f.missing ? [] : details(f),
  }));

  /* "About Book": the description's paragraphs (only <br> kept, as paragraph breaks) */
  const desc = str(d.desc).trim();
  const descParas = desc
    ? desc
        .replace(/<(?!\/?br\s*\/?>)[^>]*>/g, "")
        .split(/(?:<br\s*\/?>\s*)+/i)
        .map((p) => p.trim())
        .filter(Boolean)
    : null;

  const offer = OFFER_PAGES.test(from);
  const product: ProductData = {
    id,
    title,
    crumbs: {
      homeHref: "/" + (offer ? "offers/" : from === "hp" ? "hp/" : ""),
      homeLabel: offer ? "Offers" : "Home",
      colHref: "/books/?c=" + slug + "&from=" + from + "&t=" + encodeURIComponent(col.name),
      colName: col.name,
    },
    category,
    authors,
    people: [
      { label: "Author", list: authors.filter((p) => p.name) },
      { label: "Editor", list: editors },
      { label: "Translator", list: translators },
    ],
    desc: descParas,
    lang: str(lang),
    pages: str(pages),
    formats: formatViews,
    initial: formats.indexOf(cur),
    cover,
  };

  /* ---- related books (shared book card) ---- */
  const card = (b: CatalogueRow, c: string) => rowToCard(b, productHref(b[4], c, from), { cats, detail: G.RK_DETAIL ?? {} });

  /* more books by the same author(s): every other catalogue book that shares an author — matched on the live site's
     author id (books-formats.js) or, failing that, the author's name */
  const norm = (n: string) =>
    String(n || "")
      .toLowerCase()
      .replace(/[^a-zऀ-ॿ]+/g, " ")
      .trim();
  const mine: Record<string, string> = {};
  const myNames: Record<string, string> = {};
  for (const p of rawAuthors) {
    if (p[0]) mine[p[0]] = p[1];
    if (norm(p[1])) myNames[norm(p[1])] = p[1];
  }
  const seen = new Set<string>([id]);
  const matched = new Set<string>();
  const hits: [CatalogueRow, string][] = [];
  for (const k of Object.keys(C))
    for (const b of C[k].books) {
      if (seen.has(b[4])) continue;
      let who: string | null = null;
      for (const p of ALLF[b[4]]?.au ?? []) if (!who && p[0] != null && mine[p[0]]) who = mine[p[0]];
      if (!who) for (const n of String(b[1] || "").split(/\s*,\s*/)) if (!who && myNames[norm(n)]) who = myNames[norm(n)];
      if (who) {
        seen.add(b[4]);
        matched.add(who);
        hits.push([b, k]);
      }
    }

  const MAX = 5;
  const shown = new Set<string>();
  let byAuthor: RelatedView["byAuthor"] = null;
  if (hits.length) {
    const names = [...matched];
    const first = rawAuthors.find((p) => p[0] && matched.has(p[1]));
    let all: NonNullable<RelatedView["byAuthor"]>["all"] = null;
    if (first) {
      const p = person(first);
      const ours = !p.external;
      all = { href: p.href ?? "", external: !ours, text: (hits.length > MAX ? "All " + hits.length + " in this catalogue · " : "") + "Author page " + (ours ? "→" : "↗") };
    }
    byAuthor = {
      title: "More books by " + (names.length === 1 ? names[0] : names.length === 2 ? names.join(" & ") : "these authors"),
      cards: hits.slice(0, MAX).map(([b, k]) => {
        shown.add(b[4]);
        return card(b, k);
      }),
      all,
    };
  }

  /* more from the same collection; books already in the author row are skipped */
  const collection = col.books
    .filter((b) => b[4] !== id && !shown.has(b[4]))
    .slice(0, 4)
    .map((b) => card(b, slug));

  return { found: true, docTitle: title, product, related: { byAuthor, collection } };
}
