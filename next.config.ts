// next.config.ts
import type { NextConfig } from "next";

const isWeb = process.env.BUILD_TARGET === "web";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",

  ...(isWeb
    ? {
        basePath: "/Electron-test-",
        assetPrefix: "/Electron-test-/"
      }
    : {
        basePath: "",
        assetPrefix: "./"
      }),

  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
  experimental: { swcPlugins: [] }
};

export default nextConfig;
