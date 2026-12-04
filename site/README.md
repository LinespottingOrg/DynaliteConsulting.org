# dynalite.linespotting.com (static site)

Independent Signify Dynalite consultancy site. No framework, no dependencies.

- Copy lives in `src/content.mjs`; layout, JSON-LD, sitemap, robots.txt, llms.txt in `build.mjs`.
- `node build.mjs` writes `public/`. `python3 make-assets.py` regenerates PNG icons and the OG image in `assets/`.
- Deploy: Cloudflare Worker with static assets (`wrangler.jsonc`, custom domain dynalite.linespotting.com), LineSpotting Cloudflare account. Cloudflare Pages project limit was reached, so Workers assets are used.
- The React app at the repo root is the earlier "luxury villas" draft for dynaliteconsulting.com; it is untouched.
- Contact is info@linespotting.com only. No phone number, no private address.
