import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  images: {
    qualities: [75, 85],
    formats: ["image/avif", "image/webp"],
  },
  allowedDevOrigins: ["*.space-z.ai"],
};

export default nextConfig;
