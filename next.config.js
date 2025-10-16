// next.config.js
const { parsed: localEnv } = require('dotenv').config({
  path: `env/$.env.${process.env.NODE_ENV}`
});

module.exports = {
  env: {
    NEXT_PUBLIC_BASE_URL_AUTH: localEnv.NEXT_PUBLIC_BASE_URL_AUTH, 
    NEXT_PUBLIC_BASE_URL_BACKEND: localEnv.NEXT_PUBLIC_BASE_URL_BACKEND
  }
};

module.exports = {
  output: 'export',
  images: {
    unoptimized: true,
    domains: ['s3-alpha-sig.figma.com', 'img.freepik.com'],
  },
}
