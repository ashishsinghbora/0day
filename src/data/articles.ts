export type ArticlePlatform = 'medium' | 'linkedin';

export interface ArticleEntry {
  id: string;
  title: string;
  platform: ArticlePlatform;
  publishedDate: string; // Empty string if unverified
  excerpt: string;
  url: string;
  tags: string[];
  verified: boolean;
  note?: string;
}

/**
 * Medium articles verified directly from https://medium.com/feed/@ashishsinghbora
 * and live browser inspection of https://medium.com/@ashishsinghbora (2026-12-23).
 *
 * LinkedIn titles come from LinkVault's public profile.json; individual Pulse URLs
 * are not indexed publicly without login, so they link to the LinkedIn profile root
 * until exact article URLs are pasted here manually.
 */
export const articles: ArticleEntry[] = [
  {
    id: 'med-arl-drone',
    title: 'ARL: Building an Adaptive Reinforcement Learning Agent for 3D Drone Navigation',
    platform: 'medium',
    publishedDate: 'Nov 4, 2026',
    excerpt:
      'Using Proximal Policy Optimization (PPO), Gymnasium, Stable-Baselines3, and simulated LiDAR to train an autonomous agent in a 3D environment.',
    url: 'https://medium.com/@ashishsinghbora/arl-building-an-adaptive-reinforcement-learning-agent-for-3d-drone-navigation-5dc79272daec',
    tags: ['Reinforcement Learning', 'PPO', 'Robotics', 'Python'],
    verified: true,
  },
  {
    id: 'med-green-energy',
    title: 'The Math They Hide: A Brutal, Data-Driven Audit of the Global "Green" Energy Transition',
    platform: 'medium',
    publishedDate: 'Nov 4, 2026',
    excerpt:
      'A data-heavy review examining critical mineral concentration, extraction ratios, and supply-chain constraints behind modern battery and EV transitions.',
    url: 'https://medium.com/@ashishsinghbora/the-math-they-hide-a-brutal-data-driven-audit-of-the-global-green-energy-transition-d56366f68902',
    tags: ['Energy', 'Data Analysis', 'Policy'],
    verified: true,
  },
  {
    id: 'med-habits-2024',
    title: '5 Habits of Super Awesome People in 2024',
    platform: 'medium',
    publishedDate: 'Feb 4, 2024',
    excerpt:
      'Reflections on focusing deeply, embracing imperfection, helping others, and valuing the learning process over internet metrics.',
    url: 'https://medium.com/@ashishsinghbora/5-habits-of-super-awesome-people-in-2024-8cd1b705ee54',
    tags: ['Personal Growth', 'Habits'],
    verified: true,
  },
  {
    id: 'med-focus-hacks',
    title: 'Unlock Your Productive Potential: 5 Hacks to Sharpen Your Focus in a Distracted World',
    platform: 'medium',
    publishedDate: 'Jan 30, 2024',
    excerpt:
      'Practical notes on protecting attention and building mindful focus habits while studying and working in a noisy digital environment.',
    url: 'https://medium.com/@ashishsinghbora/unlock-your-productive-potential-5-hacks-to-sharpen-your-focus-in-a-distracted-world-d63f1e390962',
    tags: ['Productivity', 'Focus'],
    verified: true,
  },
  // LinkedIn articles (from Ashish's LinkVault profile.json; add direct Pulse URLs when ready)
  {
    id: 'li-osint-tools',
    title: 'Top 10 OSINT Tools for Effective Information Gathering',
    platform: 'linkedin',
    publishedDate: '',
    excerpt: 'Overview of open-source intelligence tools for structured research and verification.',
    url: 'https://www.linkedin.com/in/ashishsinghbora/',
    tags: ['Cybersecurity', 'OSINT'],
    verified: false,
    note: 'Direct LinkedIn article URL pending manual confirmation.',
  },
  {
    id: 'li-dev-edge-2026',
    title: "The Developer's Edge: Languages, Modules & Repos Winning 2026",
    platform: 'linkedin',
    publishedDate: '',
    excerpt: 'Notes on developer tooling, ecosystems, and language trends.',
    url: 'https://www.linkedin.com/in/ashishsinghbora/',
    tags: ['Software Engineering', 'Tooling'],
    verified: false,
    note: 'Direct LinkedIn article URL pending manual confirmation.',
  },
  {
    id: 'li-tech-intel-jan-2026',
    title: 'Tech Intelligence Report: January 24, 2026',
    platform: 'linkedin',
    publishedDate: 'Jan 24, 2026',
    excerpt: 'Curated digest of notable technology developments.',
    url: 'https://www.linkedin.com/in/ashishsinghbora/',
    tags: ['Tech Digest'],
    verified: false,
    note: 'Direct LinkedIn article URL pending manual confirmation.',
  },
  {
    id: 'li-blockchain-path',
    title: 'The Blockchain Learning Path',
    platform: 'linkedin',
    publishedDate: '',
    excerpt: 'A structured guide to understanding blockchain fundamentals.',
    url: 'https://www.linkedin.com/in/ashishsinghbora/',
    tags: ['Blockchain', 'Learning'],
    verified: false,
    note: 'Direct LinkedIn article URL pending manual confirmation.',
  },
  {
    id: 'li-ai-future',
    title: 'A Glimpse into the Future of Artificial Intelligence',
    platform: 'linkedin',
    publishedDate: '',
    excerpt: 'Reflections on near-term AI trajectories and practical implications.',
    url: 'https://www.linkedin.com/in/ashishsinghbora/',
    tags: ['AI/ML'],
    verified: false,
    note: 'Direct LinkedIn article URL pending manual confirmation.',
  },
];
