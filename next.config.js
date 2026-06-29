/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.iiti.ac.in",
      },
    ],
  },
};

module.exports = nextConfig;
