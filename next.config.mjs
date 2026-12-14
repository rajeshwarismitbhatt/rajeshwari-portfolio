/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Allow LAN access (e.g. testing from a phone) during `next dev`.
  allowedDevOrigins: ["192.168.1.4"],
};

export default nextConfig;
