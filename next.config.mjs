/** @type {import('next').NextConfig} */
const nextConfig = { images: { unoptimized: true }, reactStrictMode: true, ...(process.env.NEXT_DIST ? { distDir: process.env.NEXT_DIST } : {}) };
export default nextConfig;
