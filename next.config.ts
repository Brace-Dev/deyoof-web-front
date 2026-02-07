import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";


const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "project.bracedev.com",
        pathname: "/api/public/attachments/**",
      },
      {
        protocol: "https",
        hostname: "project.bracedev.com",
        pathname: "/api/public/attachments/**",
      },
    ],
  },
};

export default withNextIntl(nextConfig);
