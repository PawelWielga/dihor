import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from './site.js';

const allLinks = [
  {
    id: 'github',
    label: 'GitHub',
    href: GITHUB_URL,
    display: 'github.com/PawelWielga',
    icon: 'github',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: LINKEDIN_URL,
    display: 'linkedin.com/in/pawel-wielga',
    icon: 'linkedin',
    external: true,
  },
  {
    id: 'email',
    label: 'E-mail',
    href: CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}` : '',
    display: CONTACT_EMAIL,
    icon: 'mail',
    external: false,
  },
];

export const socialLinks = allLinks.filter((link) => Boolean(link.href));
