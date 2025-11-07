import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Exclude MongoDB from server component bundles
  // This prevents MongoDB from being included in Edge runtime bundles
  experimental: {
    serverComponentsExternalPackages: ["mongodb"],
  },
};

export default nextConfig;
