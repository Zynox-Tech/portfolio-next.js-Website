import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  devIndicators: false,
  // @ts-ignore
  allowedDevOrigins: ["192.168.0.100", "192.168.0.100:3000"],
};

export default nextConfig;
