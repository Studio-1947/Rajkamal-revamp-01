import { BookCard } from "@/components/books/BookCard";
import type { ShelfData } from "@/lib/home";
import { MonthTimeline } from "./MonthTimeline";
import { ShelfRail } from "./ShelfRail";

/* A homepage shelf: heading + "View all", an optional month timeline (shelves whose books carry a release month),
   and the sideways-scrolling row of book cards. */
export function Shelf({ shelf, alt }: { shelf: ShelfData; alt: boolean }) {
  const cls = ["hm-sec", alt && "hm-sec--alt", shelf.slug && `hm-sec--${shelf.slug}`].filter(Boolean).join(" ");
  return (
    <section className={cls} id={shelf.id}>
      <div className="hm-wrap">
        <header className="hm-head">
          <div>
            <p className="hm-eyebrow">{shelf.eyebrow}</p>
            <h2>{shelf.heading}</h2>
          </div>
          <div className="hm-ctl">
            <a className="hm-all" href={shelf.viewAllHref}>
              View all →
            </a>
          </div>
        </header>
        {/* the timeline filters the rail right after it (MonthTimeline relies on that order) */}
        {shelf.timeline && <MonthTimeline stops={shelf.timeline} />}
        <ShelfRail>
          {shelf.books.map((b) => (
            <BookCard key={b.id} book={b} />
          ))}
        </ShelfRail>
      </div>
    </section>
  );
}
