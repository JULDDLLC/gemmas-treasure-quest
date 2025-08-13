/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true }, // keeps PWA icons simple on Vercel
};

export default nextConfig;
