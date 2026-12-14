/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: { ignoreDuringBuilds: true },
  async redirects() {
    return [
      {
        source: "/blog/mesoterapia-capilar-que-es",
        destination: "/blog/mesoterapia-capilar-que-es-y-que-dice-la-evidencia",
        permanent: true
      }
    ];
  }
};
export default nextConfig;
