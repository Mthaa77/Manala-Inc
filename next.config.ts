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
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
        ],
      },
    ];
  },

  /* ---- Redirects & Rewrites ---- */
  async redirects() {
    return [];
  },

  /* ---- Webpack Bundle Optimization ---- */
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.optimization = {
        ...config.optimization,
        runtimeChunk: "single",
        splitChunks: {
          chunks: "all",
          cacheGroups: {
            default: false,
            vendors: false,
            /* Vendor libraries */
            vendor: {
              filename: "chunks/vendor-[contenthash].js",
              test: /node_modules/,
              priority: 10,
            },
            /* Heavy UI libraries */
            framer: {
              filename: "chunks/framer-[contenthash].js",
              test: /[\\/]node_modules[\\/]framer-motion/,
              priority: 20,
            },
            radix: {
              filename: "chunks/radix-[contenthash].js",
              test: /[\\/]node_modules[\\/]@radix-ui/,
              priority: 20,
            },
            /* Common shared modules */
            common: {
              filename: "chunks/common-[contenthash].js",
              minChunks: 2,
              priority: 5,
              reuseExistingChunk: true,
              enforceSizeThreshold: 50000,
            },
          },
        },
      };
    }

    return config;
  },

  allowedDevOrigins: ["*.space-z.ai"],
};

export default nextConfig;
