import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/LuljaLuxury",
  assetPrefix: "/LuljaLuxury/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
