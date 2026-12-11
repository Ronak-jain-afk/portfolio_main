# Ronak Jain — Spatial Systems & AI Portfolio

Interactive scroll-pinned 3D WebGL portfolio built with vanilla HTML/CSS, ES modules, and Three.js (r170).

## Local Development

Serve the repository over HTTP (required for ES modules and the `three` import map):

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Cloudflare Pages Deployment

This is a static zero-build site configured for Cloudflare Pages via [`wrangler.toml`](./wrangler.toml) and [`_headers`](./_headers).

### Option 1: Git Integration (Cloudflare Dashboard)
1. Connect the `Ronak-jain-afk/portfolio_main` repository in **Workers & Pages → Create → Pages → Connect to Git**.
2. Set:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `.`
3. Deploy.

### Option 2: Wrangler CLI
```bash
npx wrangler pages deploy .
```
