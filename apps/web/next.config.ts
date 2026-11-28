import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@cardboard/db'],
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
