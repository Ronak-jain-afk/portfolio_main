# Ronak Jain — Spatial Systems & AI Portfolio

Interactive scroll-pinned 3D WebGL portfolio built with vanilla HTML/CSS, ES modules, and Three.js (r170).

## Local Development

Serve the repository over HTTP (required for ES modules and the `three` import map):

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Cloudflare Deployment

Configured for **Cloudflare Workers Static Assets** via [`wrangler.toml`](./wrangler.toml), [`.assetsignore`](./.assetsignore), and [`_headers`](./_headers):

- **Workers Builds (Git Integration):**
  - Build command: *(leave empty)*
  - Deploy command: `npx wrangler deploy`
- **CLI:**
  ```bash
  npx wrangler deploy
  ```
- **Classic Cloudflare Pages (if not using `wrangler deploy`):**
  - Build command: *(leave empty)*
  - Build output directory: `.`
  - Deploy command: `npx wrangler pages deploy .`
