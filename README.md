# Cut My Utility Bills website

The cutmyutilitybills.com website, rebuilt in [Astro](https://astro.build) from the old WordPress site. It is a static site: `npm run build` writes plain HTML to `dist/`, which any static host can serve.

## Run it

```bash
npm install
cp .env.example .env    # optional: overrides (see below)
npm run dev             # http://localhost:4321
npm run build           # static files in dist/
```

## The quote form

The quote form is not part of this site. It is the "Utility bills" landing page form in Martin's Leads, shown here with its embed script (`src/components/QuoteForm.astro`):

```html
<script src="https://formsandpages.com/f/<slug>/embed.js" async data-redirect="/thank-you/"></script>
```

- The slug is `cut-my-utility-bills-quote` by default (Leads: Outreach > Landing pages); `PUBLIC_QUOTE_FORM_SLUG` overrides it.
- In Leads, the page must list `cutmyutilitybills.com` under "Show on a website", or browsers will refuse to show it.
- Answers, uploads, the thank-you email, the secure upload link and reminders are all handled by Leads. The form keeps `utm_*`, `keyword`, `gclid` and `fbclid` from the page address. When someone finishes, the page goes to `/thank-you/`.

## Content

- **Guides**: `src/content/blog/*.md` with `category: "guides"`, shown at `/guides/{slug}/` and listed at `/guides/` (`/blog/` redirects there). Every guide is sourced and dated.
- **Old blog removed**: the 125 old WordPress articles were removed on 2026-12-01 (thin, unsourced AI articles with almost no search traffic). Their old addresses (`/industry-analysis/...`, `/energy-brokers/...`) permanently redirect to Services and FAQs; the list is in `retired-blog-posts.mjs`.
- **Pages**: `src/pages/*.astro`. The copy shared between pages (services, benefits, FAQs, industries) is in `src/data/content.ts`. Contact details are in `src/data/site.ts`.
- **Old addresses**: `astro.config.mjs` → `redirects` maps retired WordPress pages (and, via `retired-blog-posts.mjs`, the old articles) to their new homes.

## Hosting (Cloudflare Pages)

The site is hosted on Cloudflare Pages, connected to this GitHub repository.

1. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git, and pick `MPavion/cutmyutilitybills-website`.
2. Production branch `main`. Framework preset Astro. Build command `npm run build`. Output folder `dist`. Node version comes from `.node-version` (22).
3. Environment variables (Production and Preview):
   - None are needed. The form slugs (`cut-my-utility-bills-quote`, `cut-my-utility-bills-brokers`) and company details have defaults in `src/data/site.ts`; set `PUBLIC_QUOTE_FORM_SLUG`, `PUBLIC_BROKER_FORM_SLUG`, `PUBLIC_LEGAL_ENTITY` or `PUBLIC_COMPANY_NUMBER` only to override them.
4. Once a preview looks right, add `cutmyutilitybills.com` and `www.cutmyutilitybills.com` under Custom domains. Cloudflare sets up the DNS and certificate.

Every push to `main` rebuilds the live site; every other branch gets its own preview address. Changing an environment variable needs a new deploy (Deployments > Retry).

Old WordPress addresses: the build writes `dist/_redirects` from the list in `astro.config.mjs`, so Cloudflare answers them with a permanent (301) redirect. `public/_headers` adds basic security headers and long caching for built files.

## Forms

Both forms are Martin's Leads landing pages (Outreach > Landing pages), embedded with `formsandpages.com/f/<slug>/embed.js`. Each one must list `cutmyutilitybills.com` (and the Pages preview address while testing) under "Show on a website". The quote form sends people to `/thank-you/`, the broker form to `/become-a-broker/thanks/`.
