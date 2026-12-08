import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // NREX brand photography lives on the live site's CMS bucket.
    remotePatterns: [
      { protocol: "https", hostname: "aqganetkfhmxflwovtnj.supabase.co", pathname: "/storage/v1/object/public/cms-media/**" },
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
