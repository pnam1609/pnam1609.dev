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

## Deploy to Cloudflare Pages (Free Forever)

1. Push this repository to `https://github.com/pnam1609/pnam1609.dev`.
2. Open **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Select `pnam1609/pnam1609.dev` and configure:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/`
4. Under **Custom domains**, add **`pnam1609.dev`** (Cloudflare automatically provisions DNS & HTTPS SSL).

## License

[MIT](./LICENSE) © 2026 pnam1609
