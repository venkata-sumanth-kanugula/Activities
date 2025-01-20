import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [{
      protocol: "https", hostname: "randomuser.me"
    }]
  }
  /* config options here */
};

export default nextConfig;
