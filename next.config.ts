import type { NextConfig } from "next";

// A static export (out/), published with GitHub Pages: no server, no redirects, no image optimizer.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
