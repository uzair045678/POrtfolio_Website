// Production build with root-relative URLs for Cloudflare Pages (manual uploads
// or any host serving at the domain root). Cloudflare's own Git builds already
// work with `npm run build`, because it injects CF_PAGES/CF_PAGES_URL.
process.env.CF_PAGES = "1";

const { build } = await import("vite");
await build();
await import("../prerender.mjs");
