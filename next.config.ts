import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: process.env.ONA_EXPOSED_HOST
    ? [process.env.ONA_EXPOSED_HOST]
    : [],
  cacheComponents: true,
};

export default nextConfig;
