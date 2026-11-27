/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Set NEXT_PUBLIC_BASE_PATH when hosting under a sub-path (e.g. GitHub Pages).
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
};
export default nextConfig;
