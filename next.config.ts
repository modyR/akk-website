import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      // Legacy CDN URLs still stored in some production DB rows
      { protocol: "https", hostname: "lirp.cdn-website.com" },
      { protocol: "https", hostname: "irp.cdn-website.com" },
      { protocol: "https", hostname: "dp-cdn.multiscreensite.com" },
      { protocol: "https", hostname: "dd-cdn.multiscreensite.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async headers() {
    return [
      {
        source: "/((?!_next/static|_next/image|.*\\..*).*)",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate, max-age=0",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
