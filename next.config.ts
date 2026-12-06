import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // A second build directory lets the account-mode tests build with their own settings.
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
  cacheComponents: true,
  partialPrefetching: true,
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
