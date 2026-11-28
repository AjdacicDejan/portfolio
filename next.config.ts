import type { NextConfig } from "next";

// Static export: the site builds to ./out and can be hosted on Vercel, Netlify or GitHub Pages.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
