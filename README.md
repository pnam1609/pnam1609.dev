# pnam1609.dev

Official publisher landing page for **pnam1609** — home of **[AG Account Switcher — Auto-Switch for Antigravity](https://github.com/pnam1609/ag-account-switcher)** and privacy-first open-source developer tools.

## Tech Stack

- **Zero-dependency static HTML5 + CSS3 + progressive-enhancement Vanilla JS** (`index.html`, `styles.css`, `theme-init.js`, `main.js`, `404.html`).
- **100% tokenized Dark Modern & Light Modern parity** synchronized directly with the `v2 VS Code Semantic` Figma design system (`Inter` + `JetBrains Mono`).
- **Cloudflare Pages production headers (`_headers`)** with strict CSP (zero `'unsafe-inline'` scripts), HSTS, and immutable asset caching, plus `robots.txt` and `sitemap.xml`.

## Preview Locally

Any static file server works:

```bash
npx --yes serve .
# or
python -m http.server 8080
```

## Deploy to Cloudflare Workers (Static Assets · Free Forever)

Configured via [`wrangler.jsonc`](./wrangler.jsonc) with automatic custom domain routing (`pnam1609.dev` & `www.pnam1609.dev`) and `.assetsignore`:

```bash
npx --yes wrangler deploy
```

You can also connect `pnam1609/pnam1609.dev` in **Cloudflare Dashboard → Workers & Pages → `pnam1609-dev` → Settings → Build** for automatic deploys on every push to `main`.

## License

[MIT](./LICENSE) © 2026 pnam1609
