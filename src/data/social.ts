export interface SocialLink {
  id: string;
  label: string;
  username: string;
  url: string;
  icon: 'github' | 'linkedin' | 'medium' | 'youtube' | 'orcid' | 'mail';
  primary?: boolean;
  verified: boolean;
}

export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    username: '@ashishsinghbora',
    url: 'https://github.com/ashishsinghbora',
    icon: 'github',
    primary: true,
    verified: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    username: 'ashishsinghbora',
    url: 'https://www.linkedin.com/in/ashishsinghbora/',
    icon: 'linkedin',
    primary: true,
    verified: true,
  },
  {
    id: 'medium',
    label: 'Medium',
    username: '@ashishsinghbora',
    url: 'https://medium.com/@ashishsinghbora',
    icon: 'medium',
    primary: true,
    verified: true, // Verified live RSS feed & browser inspection
  },
  {
    id: 'orcid',
    label: 'ORCID',
    username: '0009-0006-3144-5071',
    url: 'https://orcid.org/0009-0006-3144-5071',
    icon: 'orcid',
    primary: false,
    verified: true,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    username: '@Techie-Ashish',
    url: 'https://www.youtube.com/@Techie-Ashish',
    icon: 'youtube',
    primary: false,
    verified: true,
  },
];
