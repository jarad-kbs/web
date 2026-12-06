import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // A stray package-lock.json in the home directory otherwise makes Next
    // infer the wrong workspace root, which breaks file watching in dev.
    root: __dirname,
  },
};

export default nextConfig;
