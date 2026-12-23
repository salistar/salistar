import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // Images deja optimisees dans public/ ; evite aussi `sharp`, seul module natif.
  images: { unoptimized: true },
};

export default config;
