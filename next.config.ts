import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true, // Crucial if hotel logos are SVG
    remotePatterns: [
      {
        protocol: "https",
        hostname: "project.bracedev.com",
        port: "",
        pathname: "/api/public/attachments/**",
      },
      {
        protocol: "http",
        hostname: "project.bracedev.com",
        port: "",
        pathname: "/api/public/attachments/**",
      },
    ],
  },
};
export default withNextIntl(nextConfig);
