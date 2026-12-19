/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      ...["about", "products", "solutions", "contact"].map(page => ({
        source: `/${page}.html`, destination: `/${page}`, permanent: true,
      })),
    ];
  },
  experimental: {
    inlineCss: true,
  },
};

export default nextConfig;
