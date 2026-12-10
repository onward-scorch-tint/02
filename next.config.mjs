/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/02",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true
};

export default nextConfig;
