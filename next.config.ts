import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [new URL("https://zgkrelbxmwsidhbsoowb.supabase.co/storage/v1/object/public/faza-media/**")],
  },
  experimental: {
    // Uploaded images go through a Server Action; the admin panel allows up to 4 MB.
    serverActions: { bodySizeLimit: "4.5mb" },
  },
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
