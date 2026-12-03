import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import("next").NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  compress: true,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/about.html", destination: "/", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/starlead.html", destination: "/#systems", permanent: true },
      { source: "/starads.html", destination: "/#systems", permanent: true },
      { source: "/dental.html", destination: "/#systems", permanent: true },
      { source: "/case-studies.html", destination: "/#systems", permanent: true },
      { source: "/:slug.html", destination: "/", permanent: true },
      { source: "/services", destination: "/#systems", permanent: true },
      { source: "/solutions", destination: "/#systems", permanent: true },
      { source: "/pricing", destination: "/#eligibility", permanent: true },
      { source: "/contact", destination: "/#eligibility", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*.splinecode",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/:path*.(JPG|jpg|png|webp|svg|ico)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  webpack: (config) => {
    config.resolve.alias["@"] = path.join(__dirname, "src");
    return config;
  },
};

export default nextConfig;
