export type Company = 'Homecrowd' | 'Lyxonn' | 'GudFood Home' | 'Skvot';

/** Where each company name links, and the colour it takes on hover: the brand's own, dark enough to read on the paper background. */
export const COMPANIES: Record<Company, { url: string; accent: string }> = {
  Homecrowd: { url: 'https://gethomecrowd.com/', accent: '#0077a0' },
  Lyxonn: { url: 'https://lyxonn.com/', accent: '#0a7a6e' },
  'GudFood Home': { url: 'https://gudfoodhome.com.ua/en/', accent: '#bf4e0a' },
  Skvot: { url: 'https://skvot.io/uk/', accent: '#d91414' },
};
