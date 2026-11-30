import next from "eslint-config-next";

const config = [
  ...next,
  { ignores: ["public/**", ".next/**", "tools/**", "author-photos-original/**"] },
  {
    rules: {
      /* the site's own CSS sizes every image, and covers come from many hosts: plain <img> on purpose */
      "@next/next/no-img-element": "off",
      /* most links still go to static pages in public/ that next/link can't route to: plain <a> until they're ported */
      "@next/next/no-html-link-for-pages": "off",
    },
  },
];

export default config;
