// Case studies and reviews shown on the home and Industries pages.
//
// EVERYTHING HERE IS A PLACEHOLDER (placeholder: true) until Martin replaces it with a real client's story
// or a real review. Placeholders are labelled "Example" on the page so nobody mistakes them for real
// customers. Publishing made-up reviews or results as real is against UK consumer law, so when you swap
// one for a real one, set placeholder to false (or delete the line) and keep the evidence (the bills or
// the review link) on file.

export interface CaseStudy {
  placeholder?: boolean;
  sector: string;
  business: string;
  location: string;
  services: string;
  before: string;
  after: string;
  saving: string;
  summary: string;
  quote?: string;
  person?: string;
}

export interface Review {
  placeholder?: boolean;
  text: string;
  name: string;
  business: string;
  stars: 1 | 2 | 3 | 4 | 5;
  source?: string; // e.g. 'Google' or 'Trustpilot', with a link in `link`
  link?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    placeholder: true,
    sector: 'Care home',
    business: 'A 40-bed care home',
    location: 'Greater Manchester',
    services: 'Electricity and gas',
    before: '£48,000 a year',
    after: '£39,500 a year',
    saving: '£8,500 a year',
    summary: 'Out of contract and paying the supplier\'s higher standard rates. We compared the market, fixed both supplies for two years and moved the contract renewal date to the summer so it never lapses in winter again.',
    quote: 'They sorted everything, including the paperwork, and we didn\'t have to chase anyone.',
    person: 'Home manager',
  },
  {
    placeholder: true,
    sector: 'Restaurant',
    business: 'An independent restaurant and bar',
    location: 'Lancashire',
    services: 'Electricity, gas and waste',
    before: '£21,000 a year',
    after: '£17,200 a year',
    saving: '£3,800 a year',
    summary: 'Three separate suppliers and renewal letters that kept getting missed. We brought the renewals together, found a cheaper waste collection and set up reminders well before each contract ends.',
    quote: 'One phone call instead of three, and the bills went down.',
    person: 'Owner',
  },
  {
    placeholder: true,
    sector: 'Office',
    business: 'A 25-person accountancy practice',
    location: 'Cheshire',
    services: 'Electricity, broadband and phones',
    before: '£9,600 a year',
    after: '£7,900 a year',
    saving: '£1,700 a year',
    summary: 'Paying for a phone system and broadband package they had outgrown. We moved them to cloud phones and a faster line, and renewed the electricity on a fixed price.',
    quote: 'Clear advice, no jargon, and no pressure to sign.',
    person: 'Practice manager',
  },
];

export const reviews: Review[] = [
  { placeholder: true, stars: 5, name: 'Sarah', business: 'Café owner', text: 'Quick, friendly and they did what they said. Our renewal was handled weeks before the deadline.' },
  { placeholder: true, stars: 5, name: 'James', business: 'Manufacturing director', text: 'They explained exactly how they are paid before we signed anything. That honesty is why we used them.' },
  { placeholder: true, stars: 5, name: 'Priya', business: 'Retail, three shops', text: 'Saved us hours of phone calls with suppliers. Would recommend to any small business.' },
];

export const anyPlaceholders = [...caseStudies, ...reviews].some((x) => x.placeholder);
