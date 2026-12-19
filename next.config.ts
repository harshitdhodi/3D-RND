import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    qualities: [75, 80],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "www.admin.rndtechnosoft.com",
      },
      {
        protocol: "https",
        hostname: "admin.rndtechnosoft.com",
      },
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
      },
    ],
  },
  async rewrites() {
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL || "https://www.admin.rndtechnosoft.com";
    return [
      {
        source: "/uploads/:path*",
        destination: `${apiBase}/uploads/:path*`,
      },
      {
        source: "/api/upload",
        destination: `${apiBase}/api/upload`,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://embed.tawk.to https://*.tawk.to; connect-src 'self' https://www.google-analytics.com https://*.tawk.to wss://*.tawk.to https://www.admin.rndtechnosoft.com http://localhost:*; img-src 'self' data: blob: https: http://localhost:*; style-src 'self' 'unsafe-inline' https://*.tawk.to; font-src 'self' data: https://*.tawk.to; frame-src 'self' https://*.tawk.to;",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.rndtechnosoft.com",
          },
        ],
        destination: "https://rndtechnosoft.com/:path*",
        permanent: true,
      },
      {
        source: "/webdevalopment/:path*",
        destination: "/webdevelopment/:path*",
        permanent: true,
      },
      {
        source: "/portfolios",
        destination: "/portfolio",
        permanent: true,
      },
      {
        source: "/portfolios/:path*",
        destination: "/portfolio/:path*",
        permanent: true,
      },
      {
        source: "/services/ecommerce-platforms",
        destination: "/technology-solution/ecommerce-platform-engineering",
        permanent: true,
      },
      {
        source: "/services/web-cloud",
        destination: "/technology-solution/cloud-infrastructure-devops",
        permanent: true,
      },
      {
        source: "/services/mobile-apps",
        destination: "/technology-solution/mobile-applications",
        permanent: true,
      },
      {
        source: "/services/seo-search",
        destination: "/digital-marketing/technical-seo-dominance",
        permanent: true,
      },
      {
        source: "/services/social-media",
        destination: "/digital-marketing/social-media-management",
        permanent: true,
      },
      {
        source: "/services/brand-identity",
        destination: "/branding-design/brand-identity-systems",
        permanent: true,
      },
      {
        source: "/services/commercial-media",
        destination: "/media-production/commercial-video-production",
        permanent: true,
      },
      {
        source: "/services/dedicated-squads",
        destination: "/media-production/dedicated-squads",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
