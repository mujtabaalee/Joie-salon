/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/Joie-salon",
  assetPrefix: "/Joie-salon/",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
