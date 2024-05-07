/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    BACKEND_URL: process.env.BACKEND_URL,
  },
  images: {
    domains: [
      'www.gravatar.com',
      'qanvass-bucket-public-dev.s3.us-west-2.amazonaws.com',
      'placehold.co',
    ],
  },
};

export default nextConfig;
