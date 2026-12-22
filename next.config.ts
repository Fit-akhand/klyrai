import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // One canonical address for search engines: www and the old .vercel.app URL
  // permanently redirect to https://klyra.codes.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.klyra.codes" }],
        destination: "https://klyra.codes/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "klyrai.vercel.app" }],
        destination: "https://klyra.codes/:path*",
        permanent: true,
      },
    ];
  },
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
