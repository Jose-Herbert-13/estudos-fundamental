import type { NextConfig } from "next";

const nextConfig: NextConfig = process.env.CLUBE_ANDROID_BUILD === "1"
  ? { output: "export", images: { unoptimized: true }, experimental: { cpus: 2 } }
  : {};

export default nextConfig;
