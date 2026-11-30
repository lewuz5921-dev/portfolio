/** @type {import('next').NextConfig} */

// GitHub Pages 部署：如果仓库名不是 username.github.io，需要设置 basePath
// 通过环境变量 NEXT_PUBLIC_BASE_PATH 配置（GitHub Actions 会自动设置）
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  reactStrictMode: true,
  // 静态导出（GitHub Pages 需要）
  output: 'export',
  basePath: basePath,
  assetPrefix: basePath || undefined,
  images: {
    // 静态导出不支持 next/image 优化，使用原生 img
    unoptimized: true,
    remotePatterns: [{ protocol: 'https', hostname: '**' }],
  },
  // 确保 trailing slash 一致，避免 GitHub Pages 404
  trailingSlash: true,
};
module.exports = nextConfig;
