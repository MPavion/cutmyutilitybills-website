export const site = {
  name: 'Cut My Utility Bills',
  tagline: 'Your ally in cutting costs and conserving energy',
  url: 'https://cutmyutilitybills.com',
  phone: '07341 320 193',
  phoneHref: 'tel:+447341320193',
  email: 'hello@cutmyutilitybills.com',
  address: 'Utilities House, Southport, Merseyside, PR8 4TH',
};

export const nav = [
  { href: '/services/', label: 'Services' },
  { href: '/case-studies/', label: 'Industries' },
  { href: '/about/', label: 'About' },
  { href: '/faqs/', label: 'FAQs' },
  { href: '/blog/', label: 'Insights' },
  { href: '/contact/', label: 'Contact' },
];

/** The quote form lives in Martin's Leads and is shown here with its embed script. */
export const quoteForm = {
  slug: import.meta.env.PUBLIC_QUOTE_FORM_SLUG ?? '',
  host: (import.meta.env.PUBLIC_FORMS_HOST ?? 'https://formsandpages.com').replace(/\/$/, ''),
};
