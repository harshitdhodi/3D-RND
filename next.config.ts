import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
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
  async redirects() {
    return [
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
