import type { NextConfig } from "next";

// GitHub Pages 프로젝트 저장소(예: /portfolio)로 배포할 때만 BASE_PATH를 지정합니다.
// <계정>.github.io 저장소로 배포하면 비워 둡니다.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
