# dynaliteconsulting.com (static site)

Independent Signify Dynalite consultancy site. No framework, no dependencies.

- Public host: `https://dynaliteconsulting.com`. `www` and `dynalite.linespotting.com` redirect there.
- Copy lives in `src/content.mjs`; layout, JSON-LD, sitemap, robots.txt, llms.txt in `build.mjs`.
- `node build.mjs` writes `public/`. `python3 make-assets.py` regenerates PNG icons and the OG image in `assets/`.
- Deploy: Cloudflare Worker (`wrangler.jsonc` + `worker.mjs`), LineSpotting Cloudflare account. Cloudflare Pages project limit was reached, so Workers assets are used.
- The React app at the repo root stays on the Vercel preset and is not this Worker.
- Contact is info@linespotting.com only. No phone number, no private address.
