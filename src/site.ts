export const site = {
  url: 'https://oleksandrkosovan.github.io',
  name: 'Oleksandr Kosovan',
  displayName: 'Oleksandr KOSOVAN',
  nameUk: 'Олександр Косован',
  tagline: 'Research Scientist · AI, NLP & social science',
  bio: 'Oleksandr Kosovan is a Research Scientist working across artificial intelligence, natural language processing, and social science. He studies how information is manipulated online, how to tell whether AI agents really do what we ask of them, and how ground robots can navigate on their own.',
  gaId: 'G-E852QYSYP2',
  // Paste the tokens from Google Search Console and Bing Webmaster Tools here; empty values are not rendered.
  googleVerification: '',
  bingVerification: '',
};

export const nav = [
  { label: 'Research', href: '/research/' },
  { label: 'Talks', href: '/talks/' },
  { label: 'Experience', href: '/experience/' },
  { label: 'Teaching & Mentoring', href: '/teaching/' },
  { label: 'Press & Awards', href: '/press/' },
];

export const profiles = [
  { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=CvOs8wQAAAAJ' },
  { label: 'ORCID', url: 'https://orcid.org/0000-0002-9790-713X' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/kosovan-oleksandr/' },
  { label: 'GitHub', url: 'https://github.com/OleksandrKosovan' },
];

// Used only in schema.org sameAs and llms.txt.
export const scopus = 'https://www.scopus.com/authid/detail.uri?authorId=58115317400';

export const interests = [
  'Natural Language Processing',
  'Computational Propaganda & Information Manipulation',
  'AI Agents and Autonomous Systems',
  'Dual-Use Artificial Intelligence',
  'Economic & Econometric Modeling',
];

// Old addresses of the previous site → new pages.
export const oldPages: Record<string, string> = {
  publications: '/research/',
  experience: '/experience/',
  teaching: '/teaching/',
  collaborators: '/teaching/#mentoring',
  talks: '/talks/',
  services: '/experience/#service',
  slides: '/talks/',
  press: '/press/',
};
