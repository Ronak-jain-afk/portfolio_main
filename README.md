# Ronak Jain — Spatial Systems & AI Portfolio

Interactive scroll-pinned 3D WebGL portfolio built with vanilla HTML/CSS, ES modules, and Three.js (r170).

## Local Development

Serve `public/` over HTTP (required for ES modules and the `three` import map):

```bash
python -m http.server 8080 -d public
```

Then open `http://localhost:8080`.

## Cloudflare Pages Deployment

Configured for **Cloudflare Pages** via [`wrangler.toml`](./wrangler.toml) (`pages_build_output_dir = "./public"`):

- **CLI Deploy:**
  ```bash
  npx wrangler pages deploy ./public --project-name=ronak-jain-portfolio
  ```
- **Git Integration (Pages):**
  - **Framework preset:** `None`
  - **Build command:** *(leave empty)*
  - **Build output directory:** `public`
