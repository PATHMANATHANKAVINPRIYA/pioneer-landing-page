import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  async redirects() {
    // Legacy `/programmes/*` URLs. Config redirects are served as real HTTP
    // 308s, unlike a page-level redirect() which streams a client redirect.
    return [
      // Branch pages were consolidated into the Contact page.
      {
        source: "/branches/hatton",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/branches",
        destination: "/contact",
        permanent: true,
      },
      // Student Organizations lives under Campus Life; keep old community links working.
      {
        source: "/community/student-organizations",
        destination: "/campus-life/student-organizations",
        permanent: true,
      },
      // Old programme names that don't match a qualification area slug.
      {
        source: "/programmes/language-studies",
        destination: "/qualifications/language",
        permanent: true,
      },
      // Single-segment legacy URLs map to the same qualification area, so
      // `/programmes/business` lands on `/qualifications/business`.
      {
        source: "/programmes/:slug",
        destination: "/qualifications/:slug",
        permanent: true,
      },
      // Anything deeper (or `/programmes` itself) falls back to the overview.
      {
        source: "/programmes/:path*",
        destination: "/qualifications",
        permanent: true,
      },
    ];
  },
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
