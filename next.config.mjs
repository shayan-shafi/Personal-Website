/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    // the old single page linked sections by hash only; nothing else to carry over
    return [{ source: "/index.html", destination: "/", permanent: true }];
  },
};

export default nextConfig;
