import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // fully static: deployed to GitHub Pages from the `out/` folder
  output: "export",
  reactStrictMode: true,
  transpilePackages: ["three"],
  turbopack: { root: process.cwd() },
};

export default nextConfig;
