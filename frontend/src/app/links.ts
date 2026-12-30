// The site's own address and the club's external addresses in one place: change a URL here and every link on the site follows.

/** Where the site is published. Must be the same host as public/CNAME (npm run check compares them). */
export const SITE_URL = 'https://preview.turanteam.tr';

export const LINKS = {
  instagram: 'https://www.instagram.com/turan.havacilik/',
  // Team tools: members sign in on these sites; the public site only links to them.
  git: 'https://git.turanteam.tr',
  planka: 'https://planka.turanteam.tr',
} as const;
