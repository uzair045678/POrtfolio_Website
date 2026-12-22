import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const GITHUB_ORIGIN = "https://uzair045678.github.io/Portfolio_Website/";
const CLOUDFLARE_ORIGIN = "https://uzair-ahmad.pages.dev/";

// Cloudflare Pages serves from the domain root and injects CF_PAGES/CF_PAGES_URL
// into its builds; GitHub Pages serves this repo under /Portfolio_Website/.
// `npm run build:cf` sets CF_PAGES too, for manual Cloudflare deploys.
const isCloudflare = Boolean(process.env.CF_PAGES_URL || process.env.CF_PAGES);
const base = isCloudflare ? "/" : "/Portfolio_Website/";
const origin = isCloudflare ? CLOUDFLARE_ORIGIN : GITHUB_ORIGIN;

// Absolute URLs (canonical, Open Graph, sitemap, robots) must match the host
// that serves the build. Root-relative asset paths follow Vite's `base`.
function hostOriginPlugin() {
  return {
    name: "host-origin",
    apply: "build",
    transformIndexHtml(html) {
      return html.replaceAll(GITHUB_ORIGIN, origin);
    },
    closeBundle() {
      const dist = fileURLToPath(new URL("./dist/", import.meta.url));
      for (const file of ["sitemap.xml", "robots.txt", "profile.html"]) {
        const path = resolve(dist, file);
        if (!existsSync(path)) continue;
        const text = readFileSync(path, "utf8");
        if (text.includes(GITHUB_ORIGIN)) writeFileSync(path, text.replaceAll(GITHUB_ORIGIN, origin));
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), ...(isCloudflare ? [hostOriginPlugin()] : [])],
  base,
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalizedId = id.replaceAll("\\", "/");

          if (
            normalizedId.includes("/node_modules/react/") ||
            normalizedId.includes("/node_modules/react-dom/") ||
            normalizedId.includes("/node_modules/scheduler/")
          ) {
            return "react-vendor";
          }

          if (
            normalizedId.includes("/node_modules/@react-three/") ||
            normalizedId.includes("/node_modules/three/")
          ) {
            return "three-vendor";
          }
        },
      },
    },
  },
});
