/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow accessing dev assets from your LAN IP
  allowedDevOrigins: [
    "http://localhost:3000",
    "http://10.120.192.42:3000",
  ],
};

export default nextConfig;
