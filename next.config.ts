import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sử dụng Turbopack để tăng tốc độ compile (Next.js 15)
  // Chạy: npm run dev --turbo
  
  // Tối ưu hóa performance
  reactStrictMode: true, // Bật strict mode để đảm bảo code quality
  
  // Tối ưu images
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    // Giảm số lượng device sizes để compile ít hơn
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96],
  },

  // Tắt telemetry để giảm overhead
  experimental: {
    optimizePackageImports: ['@iconify/react', 'motion', '@heroicons/react'],
  },

  // Webpack optimization cho dev
  webpack: (config, { dev, isServer }) => {
    if (dev && !isServer) {
      // Giảm memory usage
      config.optimization = {
        ...config.optimization,
        removeAvailableModules: false,
        removeEmptyChunks: false,
        splitChunks: false,
      };
      
      // Tăng cache
      config.cache = {
        type: 'filesystem',
        buildDependencies: {
          config: [__filename],
        },
      };
    }
    return config;
  },

  // Transpile các packages nặng
  transpilePackages: ['@reown/appkit', '@reown/appkit-adapter-wagmi'],
};

export default nextConfig;
