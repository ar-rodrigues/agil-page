import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/servicios", destination: "/es#servicios", permanent: false },
      { source: "/tecnologia", destination: "/es#tecnologia", permanent: false },
      { source: "/proceso", destination: "/es#proceso", permanent: false },
    ];
  },
};

export default createNextIntlPlugin()(nextConfig);
