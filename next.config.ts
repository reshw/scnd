import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/jh308", destination: "/jh308/index.html", permanent: false },
      { source: "/jh308/", destination: "/jh308/index.html", permanent: false },
    ];
  },
};

export default nextConfig;
