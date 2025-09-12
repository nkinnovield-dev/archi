import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: '/architect',
  assetPrefix: '/architect',
  trailingSlash: true,
  output: 'standalone',
  async redirects() {
    return [
      {
        source: '/(.*)',
        has: [
          {
            type: 'header',
            key: 'x-forwarded-proto',
            value: 'http',
          },
        ],
        destination: 'https://amplimux.com/architect/:path*',
        permanent: true,
      },
      {
        source: '/(.*)',
        missing: [
          {
            type: 'header',
            key: 'x-forwarded-proto',
          },
        ],
        destination: 'https://amplimux.com/architect/:path*',
        permanent: true,
      },
    ];
  },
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
