# Cut My Utility Bills website

Static Astro site for cutmyutilitybills.com, rebuilt from WordPress on 2026-12-01. Start with README.md.

- The quote form is NOT built here: it is Martin's Leads' "Utility bills" landing page form (repo MPavion/Martins-Leads-V2), embedded with `https://formsandpages.com/f/<slug>/embed.js`. Slugs default to `cut-my-utility-bills-quote` and `cut-my-utility-bills-brokers` (src/data/site.ts), and the Leads landing page must list cutmyutilitybills.com under "Show on a website".
- Blog posts (`src/content/blog`) keep their WordPress addresses `/{category}/{slug}/`. Don't change slugs or categories without adding a redirect in `astro.config.mjs`.
- Martin is not a programmer: plain English, clear recommendations.
- Never invent claims, statistics or testimonials for the copy. Use what the old site said or ask Martin.
