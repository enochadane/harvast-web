/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'www.gravatar.com',
      'qanvass-bucket-public-dev.s3.us-west-2.amazonaws.com',
    ],
  },
};

export default nextConfig;
