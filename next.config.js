/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    BASE_URL: process.env.SERVER_URL,
    IMGBB_URL: process.env.IMGBB_URL,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "flagcdn.com",
        port: "",
        pathname: "/w320/**",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        port: "",
        pathname: "/wikipedia/commons/**",
      },
    ],
    domains: ["lh3.googleusercontent.com", "i.ibb.co.com"], // Ensure this matches the domain you use in image URLs
  },
};

module.exports = nextConfig;
