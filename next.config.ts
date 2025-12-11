import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 1. Naikkan Limit Upload Server Action
  experimental: {
    serverActions: {
      bodySizeLimit: '100mb', // Kita set jadi 10 MB
    },
  },

  // 2. Izinkan Next/Image mengambil gambar dari Cloudinary (Supaya preview nanti muncul)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', // Opsional: jika masih pakai dummy image
      }
    ],
  },
};

export default nextConfig;