// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Old WordPress addresses that moved. Blog posts keep their exact old addresses (/{category}/{slug}/).
const redirects = {
  '/about-us-2': '/about/',
  '/contact-us-2': '/contact/',
  '/our-services': '/services/',
  '/news': '/blog/',
  '/blog2': '/blog/',
  '/business-utility-quotes': '/get-a-quote/',
  '/utilities-quotation': '/get-a-quote/',
  '/forms': '/get-a-quote/',
  '/lp': '/get-a-quote/',
  '/lp/survey-completed-business': '/thank-you/',
  '/lp/survey-completed-domestic': '/thank-you/',
  '/upload-your-utility-bills': '/get-a-quote/',
  '/calendar': '/contact/',
  '/elementor-1979': '/care-homes/',
  '/privacy-policy-2': '/terms-conditions/',
  '/privacy-tools': '/terms-conditions/',
  '/privacy-policy': '/terms-conditions/',
  '/how-well-are-you-managing-your-business-costs': '/',
  '/our-specialist': '/about/',
  '/sample-page': '/',
  '/home-2': '/',
  '/service/business-consulting': '/services/',
  '/service/business-financing': '/services/',
  '/service/business-idea': '/services/',
  '/service/financial-research': '/services/',
  '/service/quality-resourcing': '/services/',
  '/service/brand-promotion': '/services/',
  '/category/energy-brokers': '/energy-brokers/',
  '/category/industry-analysis': '/industry-analysis/',
};

export default defineConfig({
  site: 'https://cutmyutilitybills.com',
  trailingSlash: 'always',
  redirects,
  integrations: [sitemap({ filter: (page) => !page.includes('/thank-you/') })],
});
