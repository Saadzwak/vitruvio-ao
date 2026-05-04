/** @type {import('next').NextConfig} */
const nextConfig = {
  // Note: StrictMode is disabled because it double-mounts components in dev,
  // which interrupts GSAP timelines via gsap.context().revert() + remount.
  // Production behaviour is unaffected (StrictMode only activates in dev).
  reactStrictMode: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

module.exports = nextConfig;
