export const site = {
  name: 'Cut My Utility Bills',
  tagline: 'Your ally in cutting costs and conserving energy',
  url: 'https://cutmyutilitybills.com',
  phone: '07341 320 193',
  phoneHref: 'tel:+447341320193',
  email: 'hello@cutmyutilitybills.com',
  // Postal address: the registered office (Martin, 2026-12-02: no Southport address anywhere).
  address: '5 Brayford Square, London, E1 0SG',
};

export const nav = [
  { href: '/services/', label: 'The report' },
  { href: '/how-we-are-paid/', label: "How we're paid" },
  { href: '/faqs/', label: 'Questions' },
  { href: '/guides/', label: 'Guides' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

/** The quote form lives in Martin's Leads and is shown here with its embed script. */
const formsHost = (import.meta.env.PUBLIC_FORMS_HOST ?? 'https://formsandpages.com').replace(/\/$/, '');

export const quoteForm = { slug: import.meta.env.PUBLIC_QUOTE_FORM_SLUG || 'cut-my-utility-bills-quote', host: formsHost };
export const brokerForm = { slug: import.meta.env.PUBLIC_BROKER_FORM_SLUG || 'cut-my-utility-bills-brokers', host: formsHost };

// The business behind the site, shown on the terms page when filled in.
export const legal = {
  entity: import.meta.env.PUBLIC_LEGAL_ENTITY || "Martin's Little Empire Ltd",
  companyNumber: import.meta.env.PUBLIC_COMPANY_NUMBER || '11474773',
  registeredOffice: import.meta.env.PUBLIC_REGISTERED_OFFICE || '5 Brayford Square, London, E1 0SG',
  updated: '21 December 2026',
};
