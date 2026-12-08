import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets `npm run build` run while `npm run dev` is using .next
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
