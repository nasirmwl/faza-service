import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/services/hose-bib-replacement",
        destination: "/services/main-shut-off-valve-replacement",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
