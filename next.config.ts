import type { NextConfig } from "next";

// When GITHUB_PAGES=true (set by .github/workflows/deploy.yml) the site is exported as
// static HTML under /<repo-name>, which is how GitHub Pages serves project sites.
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? process.env.PAGES_BASE_PATH ?? "/mowfak-portfolio" : "";

const nextConfig: NextConfig = {
  ...(isPages ? { output: "export", trailingSlash: true } : {}),
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    // GitHub Pages has no image server, so images are served as-is there.
    unoptimized: isPages,
    // Project images are served from Framer's CDN until you run `npm run images`,
    // which copies them into /public/images so the site no longer depends on Framer.
    remotePatterns: [{ protocol: "https", hostname: "framerusercontent.com" }],
  },
};

export default nextConfig;
