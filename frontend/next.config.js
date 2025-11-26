/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  webpack: (config) => {
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
      topLevelAwait: true,
      layers: true
    };
    // Fix for WASM modules
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
    };
    return config;
  },
  env: {
    NEXT_PUBLIC_PROJECT_ID: process.env.NEXT_PUBLIC_PROJECT_ID || 'chennai-geniai',
    NEXT_PUBLIC_REGION: process.env.NEXT_PUBLIC_REGION || 'asia-south1',
    NEXT_PUBLIC_NETWORK: process.env.NEXT_PUBLIC_NETWORK || 'preview',
    NEXT_PUBLIC_BLOCKFROST_KEY: process.env.NEXT_PUBLIC_BLOCKFROST_KEY || 'previewXlD9QbEVxbzTHiAblJGz0q9Oz5m1bMlX',
    NEXT_PUBLIC_MASUMI_WALLET: process.env.NEXT_PUBLIC_MASUMI_WALLET || 'addr_test1qzkyc6s9xarrrgr9kxp99q46tc24sfhsl2ygh7aetkc5lgerc5x6f8v3yfl28txcqp99nud4gzcn54yr6vqzaxdlnm0sk8f59u'
  }
};

module.exports = nextConfig;
