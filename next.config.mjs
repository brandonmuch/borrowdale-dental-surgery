/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Serve the supplied local assets directly without requiring a Cloudflare Images binding.
    unoptimized: true
  }
};

export default nextConfig;
