import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "randomuser.me" },
      { protocol: "https", hostname: "fakestoreapi.com" },
      { protocol: "https", hostname: "picsum.photos" },
    ]
  }
  /* config options here */
};

export default nextConfig;
