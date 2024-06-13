/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    BACKEND_URL: process.env.BACKEND_URL,
    NEXT_PUBLIC_COGNITO_USER_POOL_ID: process.env.COGNITO_USER_POOL_ID,
    NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID:
      process.env.COGNITO_USER_POOL_CLIENT_ID,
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
