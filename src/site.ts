// Site-wide settings. Change the name and repo here and it updates everywhere.
export const SITE = {
  name: 'The Fix Is In',
  slogan: "Fix it, don't toss it",
  tagline: "Fix it, don't toss it. Real repair notes and a searchable library of fixes, so fewer things end up in the landfill.",
  domain: 'thefixisin.tech',
  // Set this to your GitHub repo once it exists, e.g. 'yourname/thefixisin'.
  // It powers the "Edit this page" and "Suggest a link" buttons.
  repo: 'l0ren/TheFixIsIn',
};

export const CATEGORIES = [
  'Electronics',
  'Test equipment',
  'Appliances',
  'Power tools',
  'Batteries',
  'Automotive',
  'Household',
  'Toys & textiles',
] as const;

export const OUTCOMES = {
  fixed: { label: 'Fixed', tone: 'good' },
  partial: { label: 'Partly fixed', tone: 'warn' },
  'not-fixed': { label: 'Not fixed (yet)', tone: 'bad' },
  ongoing: { label: 'In progress', tone: 'neutral' },
} as const;

export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
