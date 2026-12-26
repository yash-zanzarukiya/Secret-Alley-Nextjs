/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/users/:username",
        destination: "/:username",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
