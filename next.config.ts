import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",

  /* ---- Performance & Bundle Optimization ---- */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,

  /* ---- Image Optimization ---- */
  /* AVIF first (best compression), WebP fallback (Next.js handles JPEG/PNG automatically) */
  images: {
    formats: ["image/avif", "image/webp"],
    /* Quality levels for srcset generation */
    qualities: [75, 85],
    /* Responsive image breakpoints */
    deviceSizes: [640, 750, 828, 1080, 1280, 1536],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    /* Cache strategy */
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year for immutable images
    /* Allow external image domains for Vercel Blob storage */
    remotePatterns: [
      {
        protocol: "https",
        hostname: "hebbkx1anhila5yf.public.blob.vercel-storage.com",
      },
    ],
  },

  /* ---- Compression & Asset Optimization ---- */
  compress: true,
  poweredByHeader: false,

  /* ---- Headers for Performance & Security ---- */
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },

  /* ---- Redirects & Rewrites ---- */
  async redirects() {
    return [];
  },

  /* ---- Turbopack Configuration ---- */
  /* Turbopack is the default bundler in Next.js 16 and handles optimization automatically */
  turbopack: {},

  allowedDevOrigins: ["*.space-z.ai"],
};

export default nextConfig;
