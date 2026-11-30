# Eleanor · AI applied to QS

Static site for the NTT DATA Quality Services AI offering (agencies, ecosystem, STLC E2E canvas and videos). No build step and no server.

- `site/index.html`: markup only.
- `site/styles.css`: styles (dark theme by default, light theme via `data-modo`).
- `site/app.js`: all the logic (rendering from `data.js`, router, STLC E2E canvas, PNG/PDF/JSON export, PPTX cards).
- `site/data.js`: all the content. To update the site, edit this file.
- `site/_headers`: security headers (Content-Security-Policy and others) and cache rules that Cloudflare Pages applies.
- `site/videos/`, `site/assets/`, `site/fonts/`: media, logo, icons and fonts. Each file stays under 25 MB (Cloudflare Pages limit). Fonts (Inter and Noto Sans, both OFL) are self-hosted WOFF2: the site makes no request to third parties.

## Code quality

`tools/quality/` holds the static checks (HTML validation with accessibility rules, ESLint, Stylelint and duplication). It is not part of the deployed site:

```
cd tools/quality && npm install && npm run lint
```

Rules to keep the site secure under the Content-Security-Policy in `site/_headers`:
- no inline `<script>` or `on…=` handlers: all JavaScript goes in `site/app.js`;
- every text from `data.js`, `localStorage` or an imported file goes through `esc()` before `innerHTML`;
- canvas boards and assistant settings read from `localStorage` or a JSON file go through `sanitizeBoard()` / `sanitizeCfg()`;
- external links use `safeUrl()` (http/https only) and `rel="noopener noreferrer"`.
If a new external host is needed (fonts, images, scripts), add it to the CSP in `site/_headers`.

## Deploy (Cloudflare)

The Cloudflare project `eleanor` was created as a **Worker with static assets** (Workers Builds). `wrangler.jsonc` tells `npx wrangler deploy` to serve `./site`; leave the build command empty and the deploy command as `npx wrangler deploy`. The site is then at `https://eleanor.<your-subdomain>.workers.dev`.

Alternative (Cloudflare Pages):

Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → `rodestrafa/eleanor`.
Project name `eleanor`, framework preset *None*, build command empty, build output directory `site`.
Every push to `main` publishes a new version.

## Access (login)

The site is internal. Protect it with Cloudflare Zero Trust → Access → Applications → Add → Self-hosted:
domain `eleanor.pages.dev` (and `*.eleanor.pages.dev` for preview deployments), policy *Allow* with the allowed emails or email domain, login method *One-time PIN*.

Version: Draft v0.15 (30/11/2026): offering web v0.13 + preloaded E2E example "Vulnerability remediation and no-regression certification" + Market trends section (headlines from the QE Market Trends 2026 deck v2.6).
