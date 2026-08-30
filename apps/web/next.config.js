/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  webpack(config, { isServer }) {
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      // Ensure react-native imports resolve to react-native-web in the Next.js web build
      'react-native$': 'react-native-web',
      // Some packages import subpaths; map them where needed
      'react-native/Libraries/Renderer/shims/ReactNative': 'react-native-web/dist/exports/ReactNative',
    };

    // Prefer web-friendly extensions before native ones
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
};

module.exports = nextConfig;
