import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      afterFiles: [
        {
          source: "/projects/devmetrics",
          destination: "/projects/devmetrics/index.html",
        },
      ],
    };
  },
};

export default nextConfig;
