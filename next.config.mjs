/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
  devIndicators: false,
};

export default nextConfig;
