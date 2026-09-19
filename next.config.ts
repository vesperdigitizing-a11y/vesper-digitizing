import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    // Keep optimized variants of /public images cached on the CDN for 31 days
    // instead of the 4h default, so visitors rarely hit a slow cold re-encode.
    // Note: replacing an image file with the same name will serve the old
    // version until the TTL expires — rename the file (or use a static import).
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
