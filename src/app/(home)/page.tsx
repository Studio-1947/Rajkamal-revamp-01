import { BookCardActions } from "@/components/books/BookCardActions";
import { CollectionTiles } from "@/components/home/CollectionTiles";
import { Hero } from "@/components/home/hero/Hero";
import { Shelf } from "@/components/home/Shelf";
import { getSearchIndex, getShelves, getTiles } from "@/lib/home";

/* Rebuilt once a day: shelves with release months place a month without a year ("December") relative to today. */
export const revalidate = 86400;

export default function HomePage() {
  const shelves = getShelves();
  return (
    <>
      <main className="hm" id="hm">
        <Hero searchIndex={getSearchIndex()} />
        <CollectionTiles tiles={getTiles()} />
        {shelves.map((s, i) => (
          <Shelf key={s.id} shelf={s} alt={i % 2 === 1} />
        ))}
      </main>
      <BookCardActions />
    </>
  );
}
