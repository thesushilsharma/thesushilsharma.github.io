import type { NextConfig } from "next";

const nextConfig: NextConfig = {
 //output: "export",
 images: {
   remotePatterns: [
     {
       protocol: 'https',
       hostname: 'images.unsplash.com',
       pathname: '/**',
     },
     {
       protocol: 'https',
       hostname: 'placehold.co',
       pathname: '/**',
     },
   ],
 },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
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
