export const SITE_URL = 'https://betterbulacan.vercel.app';
export const REPO_URL = 'https://github.com/EJDonato/betterbulacan';
export const CONTRIBUTE_URL = `${REPO_URL}/blob/main/CONTRIBUTING.md`;
export const DISCORD_URL = 'https://discord.gg/Wm3cD96hWR';
export const BETTERGOV_URL = 'https://bettergov.ph';
export const HOTLINES_PH_URL = 'https://hotlines.bettergov.ph';
export const REPORT_ERROR_URL = `${REPO_URL}/issues/new?template=data-error.yml`;

// The site name in the header links Home, so Home isn't in the menu.
export const NAV = [
  { href: '/services', label: 'Provincial Services' },
  { href: '/lgus', label: 'Municipalities & Cities' },
  { href: '/transparency', label: 'Transparency' },
  { href: '/hotlines', label: 'Hotlines' },
  { href: '/about', label: 'About' },
];

// Content is 1280px wide at most, with 18px at the sides on phones and 24px from tablets up.
export const CONTAINER_CLASS =
  'mx-auto w-full max-w-[1328px] px-[18px] md:px-6';

export const TEXT_LINK_CLASS =
  'text-navy hover:text-navy-2 inline-flex min-h-11 max-w-full items-center underline underline-offset-4 break-words';
