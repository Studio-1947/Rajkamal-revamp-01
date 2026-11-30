import type { NextConfig } from "next";

/* Pages not yet ported to React are still the static site, kept as-is under public/<page>/index.html.
   The fallback rewrite serves them at their old URLs (/about/, /books/product/?id=…), and only runs
   when no React route matches, so each page switches over as soon as it gets a route in src/app. */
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
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [{ source: "/:path+/", destination: "/:path+/index.html" }],
    };
  },
};

export default nextConfig;
