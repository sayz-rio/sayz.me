import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  experimental: {
    agentUpgrade: "latest",
  },
};

export default nextConfig;
