import data from "./json/categories.json";

/* Book id → category (was public/books/books-cats.js, made from books-detail.js), for the category line on book cards. */
export const CATEGORIES: Record<string, string> = data;
