# Cut My Utility Bills website

The cutmyutilitybills.com website, rebuilt in [Astro](https://astro.build) from the old WordPress site. It is a static site: `npm run build` writes plain HTML to `dist/`, which any static host can serve.

## Run it

```bash
npm install
cp .env.example .env    # set PUBLIC_QUOTE_FORM_SLUG (see below)
npm run dev             # http://localhost:4321
npm run build           # static files in dist/
```

## The quote form

The quote form is not part of this site. It is the "Utility bills" landing page form in Martin's Leads, shown here with its embed script (`src/components/QuoteForm.astro`):

```html
<script src="https://formsandpages.com/f/<slug>/embed.js" async data-redirect="/thank-you/"></script>
```

- Set `PUBLIC_QUOTE_FORM_SLUG` to the page's slug (Leads: Outreach > Landing pages). Without it the site shows a "call or email us" box instead.
- In Leads, the page must list `cutmyutilitybills.com` under "Show on a website", or browsers will refuse to show it.
- Answers, uploads, the thank-you email, the secure upload link and reminders are all handled by Leads. The form keeps `utm_*`, `keyword`, `gclid` and `fbclid` from the page address. When someone finishes, the page goes to `/thank-you/`.

## Content

- **Blog posts**: `src/content/blog/*.md` (HTML bodies), imported once from the WordPress backup with `python3 -I scripts/import-wordpress.py /path/to/backup-cutmyutilitybills`. Re-running it overwrites the posts. Images used by posts are in `public/wp-content/uploads/` at their old paths.
- Posts keep their old addresses: `/{category}/{slug}/`. Category pages are `/{category}/`, and the blog index is `/blog/`.
- **Pages**: `src/pages/*.astro`. The copy shared between pages (services, benefits, FAQs, industries) is in `src/data/content.ts`. Contact details are in `src/data/site.ts`.
- **Old addresses**: `astro.config.mjs` → `redirects` maps retired WordPress pages to their new homes.

## Hosting (Cloudflare Pages)

The site is hosted on Cloudflare Pages, connected to this GitHub repository.

1. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git, and pick `MPavion/cutmyutilitybills-website`.
2. Production branch `main`. Framework preset Astro. Build command `npm run build`. Output folder `dist`. Node version comes from `.node-version` (22).
3. Environment variables (Production and Preview):
   - `PUBLIC_QUOTE_FORM_SLUG`: the quote form's landing page slug in Martin's Leads.
   - `PUBLIC_BROKER_FORM_SLUG`: the Become a broker form's slug. Empty shows an email and phone box instead.
   - `PUBLIC_LEGAL_ENTITY` and `PUBLIC_COMPANY_NUMBER`: the company behind the site, shown on the terms page. Optional; the defaults in `src/data/site.ts` are already filled in.
4. Once a preview looks right, add `cutmyutilitybills.com` and `www.cutmyutilitybills.com` under Custom domains. Cloudflare sets up the DNS and certificate.

Every push to `main` rebuilds the live site; every other branch gets its own preview address. Changing an environment variable needs a new deploy (Deployments > Retry).

Old WordPress addresses: the build writes `dist/_redirects` from the list in `astro.config.mjs`, so Cloudflare answers them with a permanent (301) redirect. `public/_headers` adds basic security headers and long caching for built files.

## Forms

Both forms are Martin's Leads landing pages (Outreach > Landing pages), embedded with `formsandpages.com/f/<slug>/embed.js`. Each one must list `cutmyutilitybills.com` (and the Pages preview address while testing) under "Show on a website". The quote form sends people to `/thank-you/`, the broker form to `/become-a-broker/thanks/`.
