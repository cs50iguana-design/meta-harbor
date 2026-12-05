import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The site is fully static (no server-side rendering needed) — this makes
  // the production build a plain set of HTML/CSS/JS files in `out/`.
  output: "export",
};

export default nextConfig;
