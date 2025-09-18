import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      'images.ctfassets.net', // Contentful
      'images.unsplash.com',
      'dl.airtableusercontent.com',
      'assets.contentstack.io',
      'images.contentful.com'
    ],
  },
};

export default nextConfig;
