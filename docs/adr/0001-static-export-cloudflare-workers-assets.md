# Use Next.js Static Export for Cloudflare Workers Static Assets

**Status:** accepted

We will configure Next.js App Router with `output: 'export'` and `images: { unoptimized: true }` (serving optimized static WebP/AVIF/JPEG assets directly from `public/`) so the site deploys to Cloudflare Workers Static Assets on the free tier with zero server runtime overhead.

## Considered Options
- **Next.js static export (`output: 'export'`)**: Zero Worker CPU usage, free static asset serving on Cloudflare Workers Assets, full access to React 19, Tailwind CSS v4, Motion, and Lenis.
- **OpenNext / Cloudflare Worker SSR runtime**: Adds adapter complexity and build overhead unnecessary for a single-page marketing site with no backend routes, auth, or dynamic server data.

## Consequences
- All routing, contact actions (direct WhatsApp links), and live clock widgets run client-side or statically; if a server-side booking API or CMS webhook is added later, switch to OpenNext or a dedicated Worker endpoint.
