import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";


const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "project.bracedev.com",
      },
      {
        protocol: "https",
        hostname: "project.bracedev.com",
      },
    ],
  },
};

export default withNextIntl(nextConfig);
