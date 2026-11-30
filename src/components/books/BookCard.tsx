import { formatPrice } from "@/lib/format";
import type { BookCardData } from "@/lib/types";
import { CoverImage } from "./CoverImage";
import { WishButton } from "./WishButton";

/* One book card (same markup and classes as RKBookCard in public/kt/book-card.js; styles: public/kt/book-card.css).
   Rule: the cover is shown whole and nothing is drawn on it.
   The buttons are handled once per page by <BookCardActions />; the heart follows the wishlist (<WishButton />).
   Works in server and client components alike. */
export function BookCard({ book }: { book: BookCardData }) {
  const ext = book.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <article className="hm-card" data-month={book.month}>
      <a className="hm-cover" href={book.href} {...ext} aria-label={book.title}>
        <CoverImage src={book.img} alt={`${book.title} — cover`} />
        <span className="hm-cover__title" aria-hidden="true">
          {book.title}
        </span>
      </a>
      <div className="hm-info">
        <h3 className="hm-name">
          <a href={book.href} {...ext}>
            {book.title}
          </a>
        </h3>
        <p className="hm-author">{book.author}</p>
        <p className="hm-cat">{book.category}</p>
        {book.price != null && (
          <span className="hm-price">
            <strong>{formatPrice(book.price)}</strong>
            {book.mrp != null && book.mrp > book.price && <s>{formatPrice(book.mrp)}</s>}
            {book.off ? (
              <>
                {" "}
                <span className="hm-off">{book.off}% off</span>
              </>
            ) : null}
          </span>
        )}
        {book.outOfStock ? (
          <div className="hm-actions">
            <span className="hm-oos">Out of stock</span>
          </div>
        ) : (
          /* cards: Add to cart + wishlist only (Buy now lives on the book page) */
          <div className="hm-actions bk-actions" data-id={book.id}>
            <button type="button" className="bk-btn bk-btn--cart" data-act="cart">
              <svg className="bk-btn__cartic" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2.5 3h2.2l2.4 11.2a2 2 0 0 0 2 1.6h8.700a2 2 0 0 0 1.950-1.550L21.500 7H5.600" />
                <circle cx="9.500" cy="20" r="1.400" />
                <circle cx="17.500" cy="20" r="1.400" />
              </svg>
              <span>Add to cart</span>
            </button>
            <WishButton id={book.id} />
          </div>
        )}
      </div>
    </article>
  );
}
