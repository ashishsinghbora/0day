export interface ProfileConfig {
  name: string;
  monogram: string;
  role: string;
  location: string;
  siteUrl: string;
  email: string; // Configurable contact email (leave empty until you set your public address)
  avatarPath: string; // Optional path under /public, e.g. '/avatar.jpg'
  headlineLines: {
    solid: string[];
    outlined: string[];
  };
  tagline: string;
  intro: string;
  availability: {
    active: boolean;
    label: string;
    detail: string;
  };
  currentFocus: {
    badge: string;
    statement: string;
  };
  pillars: Array<{
    kicker: string;
    title: string;
    outlined?: boolean;
    detail: string;
  }>;
  about: {
    summary: string[];
    philosophy: string;
    education: Array<{
      degree: string;
      field: string;
      institution: string;
      period: string;
    }>;
    credentials: Array<{
      title: string;
      issuer: string;
      issuerKey: 'nism' | 'googlecloud' | 'hp';
      issued: string;
      credentialId?: string;
      skills: string[];
      url?: string;
      skillsUrl?: string;
      treasuryUrl?: string;
      imageNote?: string;
    }>;
  };
  openSource: {
    orgName: string;
    orgUrl: string;
    orgDescription: string;
    highlights: Array<{
      name: string;
      role: string;
      url: string;
      description: string;
      language: string;
    }>;
  };
}

export const profile: ProfileConfig = {
  name: 'Ashish Singh Bora',
  monogram: 'AB',
  role: 'Computer Science & Engineering Student',
  location: 'Uttarakhand, India',
  siteUrl: 'https://ashishsinghbora.github.io/0day',
  email: '', // Set your preferred public contact email here when ready
  avatarPath: '/images/avatar.webp', // Dark-theme anime engineer portrait (512x512 WebP)
  headlineLines: {
    solid: ['FIND THE', 'FLAW.'],
    outlined: ['SHIP THE', 'FIX.'],
  },
  tagline: 'Think Offensive · Engineer Defensive · Break Assumptions First',
  intro:
    "I test how systems break before attackers do—then engineer cleaner defenses, Linux/Android utilities, and open-source fixes. B.Tech CSE student contributing PRs to Google’s google/ax, reporting real bugs like ColoredCow/portal#3887, and documenting threat research honestly.",
  availability: {
    active: true,
    label: 'Open to Collaboration',
    detail: 'Research, open-source engineering & technical writing',
  },
  currentFocus: {
    badge: 'Current Focus // 2026',
    statement:
      'Studying operating systems, defensive security boundaries, and resource-efficient software—shipping verifiable open-source tools and documenting tradeoffs honestly.',
  },
  pillars: [
    {
      kicker: '01 // Systems',
      title: 'Linux & Low-Level Tooling',
      detail: 'Non-root USB/SCSI mass storage, encrypted tiered storage, modular Bash utilities, and Android/Termux tooling.',
    },
    {
      kicker: '02 // Security',
      title: 'Defensive Engineering',
      detail: 'SSRF boundaries, path-traversal checks, supply-chain patching, XXE-safe parsing, and transparent threat limits.',
    },
    {
      kicker: '03 // Intelligence',
      title: 'Applied AI & Open Source',
      detail: 'Computer vision for lunar imagery, RL environments, and open tooling built with honest benchmarks.',
    },
  ],
  about: {
    summary: [
      "I'm pursuing a B.Tech in Computer Science and Engineering at Uttarakhand Technical University (2023–2027). Most of my work starts from curiosity about internals: how block devices write sectors over USB OTG, how parsers defend against malformed inputs, or how lightweight software runs reliably on constrained hardware.",
      'I prefer building and sharing concrete, inspectable code over inflated claims. Across my repositories I try to separate implemented software, automated test coverage, and pending real-world or hardware validation clearly.',
    ],
    philosophy:
      'Understand the fundamentals, verify behavior against real failure modes, keep tooling lightweight, and document limits honestly.',
    education: [
      {
        degree: 'Bachelor of Technology (B.Tech)',
        field: 'Computer Science and Engineering',
        institution: 'Uttarakhand Technical University',
        period: '2023 – 2027',
      },
    ],
    credentials: [
      {
        title: 'Financial Education for Young Citizens',
        issuer: 'National Institute of Securities Markets (NISM)',
        issuerKey: 'nism',
        issued: 'November 2025',
        credentialId: 'ABCF1000184',
        skills: ['Investment Planning'],
        treasuryUrl:
          'https://www.linkedin.com/in/ashishsinghbora/overlay/Certifications/370131922/treasury/?profileId=ACoAAEPpy0EB2KSewBJ_HVZv0rORCrAc_lfe6P4',
        skillsUrl:
          'https://www.linkedin.com/in/ashishsinghbora/overlay/370131922/skill-associations-details/?associationType=certifications',
        imageNote: 'Verified on LinkedIn Certifications (sign-in required for document view).',
      },
      {
        title: 'Introduction to Generative AI',
        issuer: 'Google Cloud Skills Boost',
        issuerKey: 'googlecloud',
        issued: 'August 2024',
        credentialId: '10397407',
        skills: ['Generative AI', 'Artificial Intelligence (AI)'],
        url: 'https://www.cloudskillsboost.google/public_profiles/7b87c15d-80cc-423a-83d0-089cb295e9ae/badges/10397407',
        skillsUrl:
          'https://www.linkedin.com/in/ashishsinghbora/overlay/531298878/skill-associations-details/?associationType=certifications',
        imageNote: 'Public Google Cloud Skills Boost badge verifiable online.',
      },
      {
        title: 'Effective Leadership by HP LIFE',
        issuer: 'HP LIFE',
        issuerKey: 'hp',
        issued: 'July 2024',
        skills: ['Self-confidence', 'Adaptability', '+6 more on LinkedIn'],
        url: 'https://www.linkedin.com/in/ashishsinghbora/details/certifications/',
        skillsUrl:
          'https://www.linkedin.com/in/ashishsinghbora/overlay/1129707092/skill-associations-details/?associationType=certifications',
        imageNote: 'Listed on LinkedIn Certifications (sign-in required for overlay).',
      },
    ],
  },
  openSource: {
    orgName: 'StellarResearch',
    orgUrl: 'https://github.com/StellarResearch',
    orgDescription:
      'Associated GitHub organization hosting collaborative reinforcement learning and security observability repositories.',
    highlights: [
      {
        name: 'StellarResearch/ARL',
        role: 'Associated Org Repository (Forked on profile)',
        url: 'https://github.com/StellarResearch/ARL',
        description:
          'AdaptiveRL — Multi-environment reinforcement learning platform. Referenced in my Medium article on PPO-based 3D drone navigation.',
        language: 'Python',
      },
      {
        name: 'StellarResearch/OnionScan',
        role: 'Associated Org Repository',
        url: 'https://github.com/StellarResearch/OnionScan',
        description:
          'Security observability, evidence correlation, and configuration leak scanner for Tor onion services (authorized use only).',
        language: 'Go',
      },
      {
        name: 'StellarResearch/Onion-SDK',
        role: 'Associated Org Repository',
        url: 'https://github.com/StellarResearch/Onion-SDK',
        description: 'Go SDK repository under the StellarResearch organization.',
        language: 'Go',
      },
      {
        name: 'StellarResearch/Neuro-Chip-AR',
        role: 'Associated Org Repository',
        url: 'https://github.com/StellarResearch/Neuro-Chip-AR',
        description: 'Python repository under the StellarResearch organization.',
        language: 'Python',
      },
    ],
  },
};
