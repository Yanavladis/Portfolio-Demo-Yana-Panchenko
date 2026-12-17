import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // GitHub App створюється з локальної адмінки за адресою 127.0.0.1
  allowedDevOrigins: ["127.0.0.1"],
  // Storybook лежить у public/storybook; без слеша в кінці його файли не знайшлися б
  async redirects() {
    return [{ source: "/storybook", destination: "/storybook/index.html", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
