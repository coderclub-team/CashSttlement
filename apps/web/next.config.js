const { withExpo } = require('@expo/next-adapter');

/** @type {import('next').NextConfig} */
const nextConfig = withExpo({
  reactStrictMode: true,
  swcMinify: true,
  experimental: {
    forceSwcTransforms: true,
    appDir: true,
  },
  // Ensure common native packages are transpiled for web
  transpilePackages: [
    'react-native',
    'react-native-web',
    'expo',
    // add any other rn packages used by the project
  ],
  webpack(config, { isServer }) {
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      'react-native$': 'react-native-web',
    };

    config.resolve.extensions = [
      '.web.ts',
      '.web.tsx',
      '.web.js',
      '.ts',
      '.tsx',
      '.js',
      '.json',
    ].concat(config.resolve.extensions || []);

    return config;
  },
});

module.exports = nextConfig;
