// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { retiredBlogRedirects } from './retired-blog-posts.mjs';

// Old WordPress addresses that moved. The old blog posts were removed; their addresses are in retired-blog-posts.mjs.
const redirects = {
  '/about-us-2': '/about/',
  '/contact-us-2': '/contact/',
  '/our-services': '/services/',
  '/news': '/',
  '/blog2': '/',
  '/business-utility-quotes': '/get-a-quote/',
  '/utilities-quotation': '/get-a-quote/',
  '/forms': '/get-a-quote/',
  '/forms/business-utility-quotes': '/get-a-quote/',
  '/lp': '/get-a-quote/',
  '/lp/utilities-quotation': '/get-a-quote/',
  '/lp/survey-completed-business': '/thank-you/',
  '/lp/survey-completed-domestic': '/thank-you/',
  '/upload-your-utility-bills': '/get-a-quote/',
  '/calendar': '/contact/',
  '/elementor-1979': '/#examples',
  '/print-services': '/#examples',
  '/case-studies/print-services': '/#examples',
  // The old Industries and Care homes pages: the six example reports on the home page replace them.
  '/case-studies': '/#examples',
  '/care-homes': '/#examples',
  '/privacy-policy-2': '/privacy/',
  '/privacy-tools': '/privacy/',
  '/privacy-tools/privacy-policy-2': '/privacy/',
  '/privacy-policy': '/privacy/',
  '/how-well-are-you-managing-your-business-costs': '/',
  '/quizzes/how-well-are-you-managing-your-business-costs': '/',
  '/lead-dashboard': '/',
  '/lead-dashboard-2': '/',
  '/our-specialist': '/about/',
  '/sample-page': '/',
  '/home-2': '/',
  '/service/business-consulting': '/services/',
  '/service/business-financing': '/services/',
  '/service/business-idea': '/services/',
  '/service/financial-research': '/services/',
  '/service/quality-resourcing': '/services/',
  '/service/brand-promotion': '/services/',
  '/category/energy-brokers': '/faqs/',
  '/category/industry-analysis': '/services/',
  '/broker-dashboard': '/become-a-broker/',
  ...retiredBlogRedirects,
};

// Cloudflare Pages reads dist/_redirects and answers with a real 301 before serving any file.
// Astro's own redirect pages stay as a fallback for other hosts.
const cloudflareRedirects = {
  name: 'cloudflare-redirects',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const { writeFile } = await import('node:fs/promises');
      const lines = Object.entries(redirects).flatMap(([from, to]) => [`${from} ${to} 301`, `${from}/ ${to} 301`]);
      await writeFile(new URL('_redirects', dir), lines.join('\n') + '\n');
    },
  },
};

export default defineConfig({
  site: 'https://cutmyutilitybills.com',
  trailingSlash: 'always',
  redirects,
  integrations: [cloudflareRedirects, sitemap({ filter: (page) => !page.includes('/thank-you/') && !page.includes('/thanks/') })],
});
