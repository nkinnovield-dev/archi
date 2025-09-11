import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: '/architect',
  assetPrefix: '/architect',
  trailingSlash: true,
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
