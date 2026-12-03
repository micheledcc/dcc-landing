import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The originator page used to live at /borrowers.
      { source: "/borrowers", destination: "/originators", permanent: true },
    ];
  },
};

export default nextConfig;
