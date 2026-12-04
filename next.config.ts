import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // The retiring worker must still be served directly on the old host.
        source: "/:path((?!sw\\.js$).*)",
        has: [{ type: "host", value: "goofyscoops\\.varunrajan\\.com" }],
        destination: "https://app.goofyscoops.com/:path",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
