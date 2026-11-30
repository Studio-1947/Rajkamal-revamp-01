import type { NextConfig } from "next";

/* Every page is a React route in src/app. public/ holds only the static assets (CSS, images, fonts, logos) the pages
   link to, at the same URLs the static site used. */
const nextConfig: NextConfig = {
  trailingSlash: true,
  /* app/global-not-found.tsx: the site's 404 page. Needed because there is no app/layout.tsx (each route group has
     its own root layout), so a plain app/not-found.tsx would have no layout to render in. */
  experimental: { globalNotFound: true },
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: false },
      ...["kt", "kt2", "kt3", "mobile"].map((p) => ({ source: `/${p}`, destination: "/offers/", permanent: false })),
    ];
  },
};

export default nextConfig;
