/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        appDir: true,
    },
    reactStrictMode: false,
    webpack5: true,
    webpack: (config) => {
      config.resolve.fallback = { fs: false,path: false };
  
      return config;
    },
}

module.exports = nextConfig
