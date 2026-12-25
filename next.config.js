const { execFileSync } = require('node:child_process');

function updatedDate() {
  try {
    const date = execFileSync('git', ['log', '-1', '--format=%aI'], {
      encoding: 'utf8',
      stdio: 'pipe',
    });
    return new Date(date.trim()).toISOString().slice(0, 10);
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: { NEXT_PUBLIC_UPDATED_DATE: updatedDate() },
  reactStrictMode: true,
  turbopack: {},
  images: {
    formats: ['image/webp'],
    deviceSizes: [384, 480, 640, 750, 828, 960, 1080, 1200, 1440, 1920, 2560, 3840],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.isbndb.com' },
      { protocol: 'https', hostname: 'm.media-amazon.com' },
      { protocol: 'https', hostname: 'covers.openlibrary.org' },
      { protocol: 'https', hostname: 'assets.literal.club' },
      { protocol: 'https', hostname: 'prod-files-secure.s3.us-west-2.amazonaws.com' },
    ],
  },
  webpack: (config, { dev, isServer }) => {
    // Optimize hot reloading
    if (dev && !isServer) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      };
    }
    return config;
  },
};

module.exports = nextConfig;
