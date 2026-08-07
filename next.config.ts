import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Our root layout lives at app/[lang]/layout.tsx (dynamic segment), so
  // there's no single static root layout to compose a 404 page from —
  // this is exactly the case global-not-found.js exists for.
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
