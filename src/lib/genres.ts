/* The genres of the "All Books" menu and the themes they are grouped in (was the GENRES / POPULAR / THEMES lists in
   public/kt/all-books.js). Shared by the server (genre pages, the Categories page) and the header's menus. */

const NAMES = [
  "Aadivasi Literature", "Administration", "Ancient History", "Anthology", "Application Drafting", "Article", "Arts",
  "Autobiographical Novel", "Autobiography", "Bhakti Sahitya", "Biographical Novel", "Biography",
  "Chaar Phool Hain Aur Duniya Hai", "Children Book", "Cinema", "Collected Works - Rachnawali", "Colletion", "Combo",
  "Communication and Media Studies", "Computer", "Contemporary", "Crime", "Cultural history", "Cultural Novel",
  "Culture", "Cyclopedia", "Dairy", "Dalit literature", "Dalit Vimarsh", "Dance", "Deh-Bhasha Kosh", "Development",
  "Diary", "Dictionary", "Dictionary and Language Studies", "Discourse", "Dramas in Indian Languages", "Economics",
  "Education Books", "Encyclopedia", "Environment", "Epic", "Essay", "Ethic", "Feminism", "Fiction : Stories",
  "Functional Hindi", "Gandhi Literature", "General Studies", "Geography", "Health and Fitness",
  "Historical Narrative", "Historical Novel", "History", "Indian History", "India Studies", "Interview",
  "Jail Notebook", "Jansampark", "Journalism", "Language Teaching", "Law", "Lectures", "Letter", "Letters",
  "Linguistics", "Literary Criticism", "Lok-Sahitya", "Love", "Lyrics", "Magazine", "Management", "Manzarnama",
  "Marxvad", "Media", "Memoirs", "Music", "Mythological novel", "Nagarjun", "Nature", "Navgeet", "Non Fiction",
  "Novel", "Patkatha", "Personality Development", "Philosophy", "Planing", "Play", "Poem",
  "Poems in Indian languages", "Poetry", "Political Novel", "Politics", "Portrait", "Pragatiwad", "Prose",
  "Prose Poetry", "Psychology", "public administration", "Rachanwali", "Ram Sahitya", "Reference Book",
  "Regional Novel", "Religion", "Religious Literature", "Reportage", "Representative Poems",
  "Representative Stories", "Review", "Revolutionary Literature", "Romance Novel", "Sabhyata-Samiksha",
  "Sahitya Academy Awards", "Samalochana", "Sampoorana Kahaniyan", "Samvad", "Sanchayan", "Satire",
  "Satirical Novel", "Science", "Screenplay", "Self-Help", "Shayari", "Sketch", "Social Novel", "Social Studies",
  "Sociology", "Sociology and Politics", "Soor Sahitya", "Sports", "Sprituality", "Student Politics", "Technology",
  "Thought", "Translation", "Travelogue", "Trending Now", "Tribal Literature", "True Accounts", "True Stories",
  "Women's Novel", "Women Studies",
];

/** shortcuts shown above the A–Z list on phones */
const POPULAR_NAMES = [
  "Trending Now", "Sahitya Academy Awards", "Novel", "Poetry", "Fiction : Stories", "Biography", "History",
  "Children Book", "Combo",
];

/** the desktop menu's themes: a rail of themes, each pane fits without scrolling */
const THEME_NAMES: [theme: string, genres: string[]][] = [
  ["Fiction & Novels", [
    "Novel", "Fiction : Stories", "Historical Novel", "Social Novel", "Political Novel", "Regional Novel",
    "Cultural Novel", "Mythological novel", "Romance Novel", "Satirical Novel", "Women's Novel",
    "Autobiographical Novel", "Biographical Novel", "Crime", "Representative Stories", "Sampoorana Kahaniyan",
    "Love", "Satire", "Contemporary",
  ]],
  ["Poetry & Lyrics", [
    "Poetry", "Poem", "Poems in Indian languages", "Representative Poems", "Prose Poetry", "Navgeet", "Shayari",
    "Lyrics", "Epic", "Bhakti Sahitya", "Soor Sahitya", "Ram Sahitya",
  ]],
  ["Drama, Cinema & Arts", [
    "Play", "Dramas in Indian Languages", "Patkatha", "Screenplay", "Manzarnama", "Samvad", "Cinema", "Music",
    "Dance", "Arts",
  ]],
  ["Lives, Letters & Travel", [
    "Biography", "Autobiography", "Memoirs", "Diary", "Dairy", "Jail Notebook", "Letter", "Letters", "Interview",
    "Portrait", "Sketch", "Travelogue", "Reportage", "True Accounts", "True Stories", "Historical Narrative",
  ]],
  ["Essays & Criticism", [
    "Non Fiction", "Essay", "Article", "Prose", "Literary Criticism", "Samalochana", "Review", "Thought",
    "Discourse", "Lectures", "Sabhyata-Samiksha", "Anthology", "Sanchayan",
  ]],
  ["History & Culture", [
    "History", "Indian History", "Ancient History", "India Studies", "Cultural history", "Culture", "Lok-Sahitya",
    "Aadivasi Literature", "Tribal Literature", "Dalit literature", "Dalit Vimarsh", "Nature", "Environment",
    "Geography",
  ]],
  ["Society & Politics", [
    "Politics", "Sociology", "Sociology and Politics", "Social Studies", "Economics", "Development", "Feminism",
    "Women Studies", "Gandhi Literature", "Marxvad", "Pragatiwad", "Revolutionary Literature", "Student Politics",
    "Law", "Administration", "public administration", "Planing", "Jansampark",
  ]],
  ["Philosophy & Self", [
    "Philosophy", "Religion", "Religious Literature", "Sprituality", "Ethic", "Psychology", "Self-Help",
    "Personality Development", "Health and Fitness", "Sports",
  ]],
  ["Language, Media & Learning", [
    "Linguistics", "Language Teaching", "Functional Hindi", "Translation", "Dictionary",
    "Dictionary and Language Studies", "Deh-Bhasha Kosh", "Encyclopedia", "Cyclopedia", "Reference Book",
    "Education Books", "General Studies", "Application Drafting", "Media", "Journalism",
    "Communication and Media Studies", "Magazine", "Computer", "Science", "Technology", "Management",
  ]],
  ["Collections & Specials", [
    "Trending Now", "Sahitya Academy Awards", "Children Book", "Combo", "Collected Works - Rachnawali", "Rachanwali",
    "Colletion", "Nagarjun", "Chaar Phool Hain Aur Duniya Hai",
  ]],
];

export interface Genre {
  name: string;
  slug: string;
  /** lower-cased name: what searches match against */
  key: string;
}

export interface GenreTheme {
  name: string;
  /** in the menu's order (the Categories page sorts them A–Z) */
  items: Genre[];
}

export const genreSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** The All Books page for a genre slug ("all" for every book). */
export const genreHref = (slug: string) => "/books/?g=" + encodeURIComponent(slug);

/** every genre, sorted A–Z by key */
export const GENRES: readonly Genre[] = NAMES.map((n) => ({ name: n, slug: genreSlug(n), key: n.toLowerCase() })).sort((a, b) =>
  a.key.localeCompare(b.key),
);

const bySlug = new Map(GENRES.map((g) => [g.slug, g]));
export const genreBySlug = (slug: string) => bySlug.get(slug);

export const POPULAR_GENRES: readonly Genre[] = POPULAR_NAMES.map((n) => bySlug.get(genreSlug(n))).filter((g): g is Genre => !!g);

/** The themes, with their genres in the menu's order: names are matched to genres by slug (unknown ones dropped), and
    genres no theme lists go under the last theme. */
export const GENRE_THEMES: readonly GenreTheme[] = (() => {
  const themes = THEME_NAMES.map(([name, names]) => ({
    name,
    items: names.map((n) => bySlug.get(genreSlug(n))).filter((g): g is Genre => !!g),
  }));
  const placed = new Set(themes.flatMap((t) => t.items.map((g) => g.slug)));
  for (const g of GENRES) if (!placed.has(g.slug)) themes[themes.length - 1].items.push(g);
  return themes;
})();
