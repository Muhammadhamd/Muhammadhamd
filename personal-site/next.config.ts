import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this folder (the monorepo has multiple lockfiles).
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      // One canonical host: www.hamdali.com served 200 duplicates of every page.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.hamdali.com" }],
        destination: "https://hamdali.com/:path*",
        permanent: true,
      },
      // Legacy URL still indexed in Search Console.
      {
        source: "/ai-chatbot-development",
        destination: "/services/ai-chatbot-development",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
