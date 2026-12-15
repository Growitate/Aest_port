import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Static export into ./out (generates out/index.html for static hosts) */
  output: "export",
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ["*.trycloudflare.com"],
  typescript: {
    // Type checking is verified via `npm run typecheck` (`tsc --noEmit`);
    // skip the redundant in-build `tsc` subprocess on constrained deploy hosts.
    ignoreBuildErrors: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
