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
  'Smart home',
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

// What failed. Every repair and every link gets one component and one mode,
// so the Stats page can count failures consistently.
export const COMPONENTS = {
  capacitor: 'Capacitor',
  battery: 'Battery / cells',
  'power-supply': 'Power supply (other parts)',
  switch: 'Switch / relay',
  'control-board': 'Control board / electronics',
  connection: 'Wiring, connector or solder joint',
  motor: 'Motor / fan',
  heating: 'Heating element / igniter',
  sensor: 'Sensor / probe / thermistor',
  mechanical: 'Mechanical part (gear, belt, hinge, latch)',
  seal: 'Seal / gasket / hose',
  'pump-valve': 'Pump / valve',
  display: 'Display / backlight / LEDs',
  audio: 'Speaker, driver or microphone',
  firmware: 'Firmware / software / pairing',
  material: 'Fabric, housing or finish',
  unknown: 'Not determined',
} as const;

export const MODES = {
  'wear-out': 'Wear-out from normal use',
  aging: 'Age-related degradation',
  overheating: 'Heat damage / overheating',
  contamination: 'Dirt, corrosion or debris',
  defect: 'Design defect or poor-quality part',
  damage: 'Physical damage or accident',
  configuration: 'Settings, pairing or software state',
  unknown: 'Not determined',
} as const;

// Placeholder values for make/model that the stats ignore
export const UNKNOWN_VALUES = ['unknown', 'generic', 'various', 'n/a'];
export const isKnown = (s?: string) => !!s && !UNKNOWN_VALUES.includes(s.trim().toLowerCase());

export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
