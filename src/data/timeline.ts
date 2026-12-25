export type TimelineCategory =
  | 'Projects'
  | 'Research'
  | 'Open Source'
  | 'Cybersecurity'
  | 'AI / Machine Learning'
  | 'Linux / Systems'
  | 'Hardware'
  | 'Learning';

export type TimelineMaturity = 'Started' | 'Implemented' | 'Validated' | 'Released';

export type TimelineStatus =
  | 'Completed'
  | 'In Progress'
  | 'Research'
  | 'Paused'
  | 'Archived';

export interface TimelineMilestone {
  id: string;
  title: string;
  date: string; // ISO YYYY-MM-DD or YYYY-MM (sorted newest first)
  displayDate: string; // Explicit precision shown to readers
  year: number;
  category: TimelineCategory;
  project: string;
  status: TimelineStatus;
  maturity: TimelineMaturity;
  major?: boolean;
  shortDescription: string;
  detailedDescription?: string;
  technologies: string[];
  repositoryUrl?: string;
  demoUrl?: string;
  articleUrl?: string;
  caseStudyUrl?: string;
  image?: string;
  achievements?: string[];
  relatedMilestones?: string[];
}

/**
 * Manually authored, verified engineering milestones (kept strictly separate
 * from automated GitHub activity snapshots). Only real dates recovered from
 * GitHub API metadata, Medium RSS, LinkedIn credentials, or verified snapshots
 * are included.
 */
export const timelineMilestones: TimelineMilestone[] = [
  {
    id: 'tl-0day-portfolio-v2',
    title: '0day Engineering Portfolio Upgrade & Case-Study Architecture',
    date: '2026-12-26',
    displayDate: 'Dec 2026',
    year: 2026,
    category: 'Projects',
    project: '0day Portfolio',
    status: 'Completed',
    maturity: 'Validated',
    major: true,
    shortDescription:
      'Upgraded the static Astro portfolio with self-hosted WOFF2 fonts, lightweight compositor CSS, Engineering Timeline, GitHub Dashboard, Research hub, and 6 deep project case studies.',
    detailedDescription:
      'Removed continuous blur, scanline, and canvas animations in favor of static radial obsidian/crimson backdrops, self-hosted Space Grotesk and JetBrains Mono variable fonts, generated a 1200×630 PNG Open Graph preview, and added weekly GitHub Actions snapshot automation.',
    technologies: ['Astro', 'TypeScript', 'Tailwind CSS', 'GitHub Actions', 'GitHub Pages'],
    repositoryUrl: 'https://github.com/ashishsinghbora/0day',
    demoUrl: 'https://ashishsinghbora.github.io/0day/',
    achievements: [
      'Self-hosted variable fonts (53 KB combined)',
      '6 dedicated project case-study pages',
      'Weekly snapshot refresh workflow with rate-limit fallback',
    ],
    relatedMilestones: ['tl-sec-sprint-dec-2026'],
  },
  {
    id: 'tl-sec-sprint-dec-2026',
    title: 'Cross-Repository Security Patching & Documentation Standardization',
    date: '2026-12-23',
    displayDate: '23 Dec 2026',
    year: 2026,
    category: 'Cybersecurity',
    project: 'Multiple Repositories',
    status: 'Completed',
    maturity: 'Validated',
    major: true,
    shortDescription:
      'Patched critical dependency and code-level vulnerabilities across LinkVault, EDA-Agent, Magicloder, Portfolio, Project_Hub, MailRadar, Void, and FlashCore; opened 9 README standardization PRs.',
    detailedDescription:
      'Addressed GHSA-p4f5-76q4-ffq7 (Vite dev-server RCE), critical Next.js/DOMPurify/Vitest advisories, replaced shell=True in Void’s Telegram handler with shlex/arg-vector validation, added IPv4-mapped IPv6 handling in MailRadar’s SSRF guard, and added FAT32/GPT write/flush validation + fault-injection tests in FlashCore.',
    technologies: ['Vite', 'Next.js', 'Python', 'Kotlin', 'CodeQL', 'Dependabot'],
    repositoryUrl: 'https://github.com/ashishsinghbora/Flashcore/pull/44',
    articleUrl: '/writing/hardening-vite-dev-servers-and-lockfiles',
    achievements: [
      '11 security/bug PRs merged across 8 repositories',
      '9 documentation standardization PRs opened',
      'FlashCore automated suite expanded to 190 tests (189 JVM/Robolectric + 1 instrumentation)',
    ],
    relatedMilestones: ['tl-flashcore-init', 'tl-void-init', 'tl-mailradar-init'],
  },
  {
    id: 'tl-drone-diffusion-pr',
    title: 'Data-Leakage Fix PR on drone-diffusion-brain',
    date: '2026-12-21',
    displayDate: '21 Dec 2026',
    year: 2026,
    category: 'AI / Machine Learning',
    project: 'drone-diffusion-brain',
    status: 'In Progress',
    maturity: 'Implemented',
    shortDescription:
      'Opened PR #8 computing normalization statistics solely from selected training episodes to eliminate validation leakage.',
    detailedDescription:
      'Identified and reported issue #7 covering validation leakage in normalization statistics and submitted a focused fix in LazyKaddu/drone-diffusion-brain.',
    technologies: ['Python', 'PyTorch', 'Diffusers'],
    repositoryUrl: 'https://github.com/LazyKaddu/drone-diffusion-brain/pull/8',
  },
  {
    id: 'tl-medium-arl-energy',
    title: 'Published Technical Articles on ARL Drone RL & Energy Audit',
    date: '2026-11-04',
    displayDate: '04 Nov 2026',
    year: 2026,
    category: 'Research',
    project: 'ARL',
    status: 'Completed',
    maturity: 'Validated',
    shortDescription:
      'Published two long-form articles on Medium: PPO-based 3D drone navigation in ARL and a data-driven review of global energy-transition mineral constraints.',
    detailedDescription:
      'Documented the Proximal Policy Optimization (PPO), Gymnasium, Stable-Baselines3, and simulated LiDAR pipeline used in StellarResearch/ARL alongside an analytical critique of battery/EV supply-chain math.',
    technologies: ['PPO', 'Reinforcement Learning', 'Python', 'Technical Writing'],
    articleUrl: 'https://medium.com/@ashishsinghbora/arl-building-an-adaptive-reinforcement-learning-agent-for-3d-drone-navigation-5dc79272daec',
    caseStudyUrl: '/projects/arl',
    relatedMilestones: ['tl-arl-init'],
  },
  {
    id: 'tl-linkvault-init',
    title: 'Created LinkVault Static Identity Deck & Local Studio',
    date: '2026-11-04',
    displayDate: '04 Nov 2026',
    year: 2026,
    category: 'Projects',
    project: 'LinkVault',
    status: 'Completed',
    maturity: 'Validated',
    major: true,
    shortDescription:
      'Built a zero-tracker static identity deck with a Zod-validated JSON schema and a local-only 11-tab Vite Studio excluded from production builds.',
    detailedDescription:
      'Enforced a strict build-time security boundary where studio.html and disk-write Vite middleware are active only on 127.0.0.1 during dev and stripped from dist/ when deploying to GitHub Pages.',
    technologies: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Zod', 'Three.js'],
    repositoryUrl: 'https://github.com/ashishsinghbora/LinkVault',
    demoUrl: 'https://ashishsinghbora.github.io/LinkVault/',
    caseStudyUrl: '/projects/linkvault',
    image: '/images/projects/linkvault.webp',
  },
  {
    id: 'tl-mailradar-init',
    title: 'Created MailRadar Outreach Intelligence Platform',
    date: '2026-10-31',
    displayDate: '31 Oct 2026',
    year: 2026,
    category: 'Cybersecurity',
    project: 'MailRadar',
    status: 'In Progress',
    maturity: 'Implemented',
    shortDescription:
      'Built a self-hostable FastAPI + Next.js outreach platform featuring provenance tracking, DNS/MX checks, and SSRF-hardened fetching.',
    detailedDescription:
      'Designed around explicit human approval queues and safe HTTP fetching. Fixed a NameError crash and added IPv4-mapped IPv6 validation in backend/core/ssrf.py during the December 2026 hardening sprint.',
    technologies: ['Python', 'FastAPI', 'Next.js 15.5', 'PostgreSQL', 'Docker'],
    repositoryUrl: 'https://github.com/ashishsinghbora/MailRadar',
    articleUrl: '/writing/defending-ssrf-ipv4-mapped-ipv6',
  },
  {
    id: 'tl-technexus-prs',
    title: 'Shipped 6 Merged PRs to TechNexusOrg/platform',
    date: '2026-10-30',
    displayDate: '30 Oct 2026',
    year: 2026,
    category: 'Open Source',
    project: 'TechNexusOrg/platform',
    status: 'Completed',
    maturity: 'Validated',
    major: true,
    shortDescription:
      'Hardened production config and GitHub trust boundaries, added Ed25519 cryptographic credentials, learning tracks, internships, and a portal redesign.',
    detailedDescription:
      'Delivered PRs #12, #14, #16, #18, #20, and #21 covering security configuration, contributor privacy/governance, institutional credential signing with Ed25519, cohort workflows, and UX redesign.',
    technologies: ['TypeScript', 'Ed25519', 'Next.js', 'AppSec'],
    repositoryUrl: 'https://github.com/TechNexusOrg/platform/pull/12',
    achievements: ['6 pull requests merged in a single release cycle'],
  },
  {
    id: 'tl-google-ax-review',
    title: 'Code Review on Google Agent Executor (google/ax #405)',
    date: '2026-10-19',
    displayDate: 'Sep–Oct 2026',
    year: 2026,
    category: 'Open Source',
    project: 'google/ax',
    status: 'Completed',
    maturity: 'Validated',
    shortDescription:
      'Reviewed PR #405 translating TaskSpec.resources.limits to ActorTemplate in Google’s open agentic orchestration runtime (merged 19 Oct 2026).',
    detailedDescription:
      'Posted 4 technical review comments checking TaskSpec resource-limit translation addressing issue #369.',
    technologies: ['Go', 'Kubernetes', 'Code Review'],
    repositoryUrl: 'https://github.com/google/ax/pull/405',
    relatedMilestones: ['tl-google-ax-pr'],
  },
  {
    id: 'tl-ghradar-init',
    title: 'Created ghradar Terminal GitHub Discovery TUI',
    date: '2026-09-29',
    displayDate: '29 Sep 2026',
    year: 2026,
    category: 'Projects',
    project: 'ghradar',
    status: 'Completed',
    maturity: 'Implemented',
    shortDescription:
      'Built a keyboard-driven Textual TUI and CLI for local GitHub repository discovery and contribution intelligence.',
    technologies: ['Python', 'Textual', 'GitHub API'],
    repositoryUrl: 'https://github.com/ashishsinghbora/ghradar',
  },
  {
    id: 'tl-google-ax-pr',
    title: 'Merged PR in Google Agent Executor (google/ax #403)',
    date: '2026-09-25',
    displayDate: '25 Sep 2026',
    year: 2026,
    category: 'Open Source',
    project: 'google/ax',
    status: 'Completed',
    maturity: 'Validated',
    major: true,
    shortDescription:
      'Fixed broken task-runner Docker builds where .dockerignore excluded bin/ from the build context (issue #364).',
    detailedDescription:
      'Submitted and merged PR #403 into google/ax (15.4k★), restoring reproducible `make build-task-runner` builds.',
    technologies: ['Go', 'Docker', 'Build Systems'],
    repositoryUrl: 'https://github.com/google/ax/pull/403',
    achievements: ['Merged upstream in google/ax on the same day opened'],
  },
  {
    id: 'tl-linuxscripts-init',
    title: 'Created LinuxScripts Modular Sysadmin Utility Suite',
    date: '2026-09-23',
    displayDate: '23 Sep 2026',
    year: 2026,
    category: 'Linux / Systems',
    project: 'LinuxScripts',
    status: 'Completed',
    maturity: 'Implemented',
    shortDescription:
      'Published standalone Bash utilities for Linux networking, storage, diagnostics, SSH, and automation with strict set -euo pipefail.',
    technologies: ['Bash', 'POSIX Shell', 'Linux'],
    repositoryUrl: 'https://github.com/ashishsinghbora/LinuxScripts',
  },
  {
    id: 'tl-arl-init',
    title: 'StellarResearch/ARL (AdaptiveRL) Created & Scaled',
    date: '2026-09-16',
    displayDate: '16 Sep 2026',
    year: 2026,
    category: 'AI / Machine Learning',
    project: 'ARL',
    status: 'Research',
    maturity: 'Validated',
    major: true,
    shortDescription:
      'Launched AdaptiveRL under StellarResearch featuring 3-DOF kinematic and 6-DOF rigid-body quadrotor RL simulation environments.',
    detailedDescription:
      'Contributed 79 merged PRs and 60 issues covering RK4 6-DOF dynamics, configurable LiDAR noise/dropout, reproducible experiment manifests, distribution-shift protocols, and an interactive Streamlit flight deck.',
    technologies: ['Python', 'Stable-Baselines3', 'Gymnasium', 'PPO', 'SAC', 'Streamlit'],
    repositoryUrl: 'https://github.com/StellarResearch/ARL',
    demoUrl: 'https://stellarresearch.github.io/ARL/',
    caseStudyUrl: '/projects/arl',
    achievements: [
      '79 merged pull requests across simulation & reproducibility',
      'Clear educational scope — not a physical flight controller',
    ],
    relatedMilestones: ['tl-medium-arl-energy'],
  },
  {
    id: 'tl-onionscan-init',
    title: 'StellarResearch/OnionScan Security Observability Scanner',
    date: '2026-09-12',
    displayDate: '12 Sep 2026',
    year: 2026,
    category: 'Cybersecurity',
    project: 'OnionScan',
    status: 'In Progress',
    maturity: 'Implemented',
    shortDescription:
      'Contributed 41 commits to StellarResearch’s Go-based configuration leak and evidence-correlation scanner for authorized Tor onion service auditing.',
    technologies: ['Go', 'Tor', 'Security Observability'],
    repositoryUrl: 'https://github.com/StellarResearch/OnionScan',
  },
  {
    id: 'tl-coloredcow-3887',
    title: 'Responsible Disclosure: ColoredCow/portal #3887',
    date: '2026-09-10',
    displayDate: '10 Sep 2026 (Closed 12 Oct 2026)',
    year: 2026,
    category: 'Cybersecurity',
    project: 'ColoredCow/portal',
    status: 'Completed',
    maturity: 'Validated',
    major: true,
    shortDescription:
      'Reported unauthenticated exposure of Laravel Ignition debug pages revealing stack traces, filesystem paths, routes, and versions on the UAT HR portal.',
    detailedDescription:
      'Documented the exposed environment details and remediation guidance in ColoredCow/portal issue #3887; acknowledged and closed on 12 October 2026.',
    technologies: ['Laravel', 'PHP', 'AppSec', 'Responsible Disclosure'],
    repositoryUrl: 'https://github.com/ColoredCow/portal/issues/3887',
  },
  {
    id: 'tl-ets-init',
    title: 'Created ETS — Encrypted Tiered Storage for Linux',
    date: '2026-09-07',
    displayDate: '07 Sep 2026',
    year: 2026,
    category: 'Linux / Systems',
    project: 'ETS',
    status: 'Completed',
    maturity: 'Implemented',
    shortDescription:
      'Engineered a rootless systemd user-unit pipeline uniting fast local NVMe/SSD caching with AES-256 encrypted Rclone remotes via MergerFS.',
    detailedDescription:
      'Built for SBCs (Raspberry Pi, Rockchip, Mini PCs) and low-resource home servers with routine time-based eviction, panic LRU eviction, mount watchdog recovery, live ets-monitor dashboard, and Telegram/webhook alerts.',
    technologies: ['Bash', 'Linux', 'Rclone Crypt', 'MergerFS', 'systemd'],
    repositoryUrl: 'https://github.com/ashishsinghbora/ETS',
    caseStudyUrl: '/projects/ets',
    image: '/images/projects/ets.webp',
  },
  {
    id: 'tl-void-init',
    title: 'Created Void — Lightweight Android/Termux Edge Daemon',
    date: '2026-09-04',
    displayDate: '04 Sep 2026',
    year: 2026,
    category: 'Linux / Systems',
    project: 'Void',
    status: 'In Progress',
    maturity: 'Implemented',
    shortDescription:
      'Started Void, a Python daemon with a mobile TUI, 6-hub Telegram control center, SQLite WAL storage, and optional <2 GB local models.',
    detailedDescription:
      'Bridges Termux:API hardware hooks with authenticated Telegram commands via SecureCommandExecutor (shell=False, arg-vector validation). Core modules and 25 test files exist; hardening issues #3–#9 remain tracked.',
    technologies: ['Python', 'Termux:API', 'Telegram Bot API', 'SQLite WAL', 'pytest'],
    repositoryUrl: 'https://github.com/ashishsinghbora/Void',
    demoUrl: 'https://ashishsinghbora.github.io/Void/',
    caseStudyUrl: '/projects/void',
    image: '/images/projects/void.webp',
  },
  {
    id: 'tl-samanvaya-init',
    title: 'Created Samanvaya — Lunar Image Registration Engine',
    date: '2026-09-03',
    displayDate: '03 Sep 2026',
    year: 2026,
    category: 'Research',
    project: 'Samanvaya',
    status: 'Research',
    maturity: 'Implemented',
    major: true,
    shortDescription:
      'Built a multi-modal lunar optical image registration framework for SIH PS 26166 (Chandrayaan-2 OHRC/TMC-2 vs LRO/SELENE).',
    detailedDescription:
      'Combines Minnaert/Lommel-Seeliger normalization, Log-Gabor phase congruency, Fourier-Mellin alignment, LoFTR with classical fallbacks, USAC-MAGSAC++, 2D Taylor Hessian refinement, and defusedxml PDS4 parsing. Synthetic validation complete; real orbital pair validation pending.',
    technologies: ['Python', 'PyTorch', 'Kornia', 'OpenCV', 'Rasterio', 'defusedxml'],
    repositoryUrl: 'https://github.com/ashishsinghbora/Samanvaya',
    demoUrl: 'https://ashishsinghbora.github.io/Samanvaya/',
    caseStudyUrl: '/projects/samanvaya',
    image: '/images/projects/samanvaya.webp',
  },
  {
    id: 'tl-flashcore-init',
    title: 'Created FlashCore — Non-Root Android Bootable USB Tool',
    date: '2026-08-30',
    displayDate: '30 Aug 2026',
    year: 2026,
    category: 'Hardware',
    project: 'FlashCore',
    status: 'In Progress',
    maturity: 'Implemented',
    major: true,
    shortDescription:
      'Implemented raw SCSI Bulk-Only Transport, MBR/GPT partitioning, FAT32, ISO9660/Joliet, and Linux/Windows UEFI/Ventoy strategies in Kotlin.',
    detailedDescription:
      'Enforces downward architecture with a BlockDevice test harness allowing software fault-injection across 190 automated tests. Physical USB OTG and PC motherboard boot validation remain explicitly pending.',
    technologies: ['Kotlin', 'Android USB Host', 'SCSI BOT', 'FAT32', 'MBR/GPT', 'Jetpack Compose'],
    repositoryUrl: 'https://github.com/ashishsinghbora/Flashcore',
    caseStudyUrl: '/projects/flashcore',
    image: '/images/projects/flashcore.webp',
    achievements: ['190 automated software tests; hardware validation pending'],
  },
  {
    id: 'tl-eda-agent-init',
    title: 'Created EDA-Agent — RTL Verification Workbench',
    date: '2026-08-24',
    displayDate: '24 Aug 2026',
    year: 2026,
    category: 'Hardware',
    project: 'EDA-Agent',
    status: 'In Progress',
    maturity: 'Implemented',
    shortDescription:
      'Built a Verilog/SystemVerilog verification pipeline linking Verilator linting, Yosys synthesis checks, and cocotb testbenches behind FastAPI + React.',
    technologies: ['Python', 'Verilog', 'Verilator', 'Yosys', 'cocotb', 'FastAPI', 'React'],
    repositoryUrl: 'https://github.com/ashishsinghbora/EDA-Agent',
    demoUrl: 'https://ashishsinghbora.github.io/EDA-Agent/',
    image: '/images/projects/eda-agent.webp',
  },
  {
    id: 'tl-monkeytype-pb',
    title: 'Monkeytype 148 WPM Personal Best (10 Words, 100% Acc)',
    date: '2026-03-04',
    displayDate: '04 Mar 2026',
    year: 2026,
    category: 'Learning',
    project: 'Typing Telemetry',
    status: 'Completed',
    maturity: 'Validated',
    shortDescription:
      'Logged a verified 148 WPM peak with 100% accuracy on Monkeytype (10 words); Top 16.47% all-time English 60s leaderboard.',
    technologies: ['Monkeytype', 'Mechanical Keyboard'],
    demoUrl: 'https://monkeytype.com/profile/ashishsinghbora',
  },
  {
    id: 'tl-project-hub-init',
    title: 'Created Project_Hub (SelfLearningML 2D Simulation)',
    date: '2026-02-16',
    displayDate: '16 Feb 2026',
    year: 2026,
    category: 'AI / Machine Learning',
    project: 'Project_Hub',
    status: 'In Progress',
    maturity: 'Started',
    shortDescription:
      'Built a genetic-algorithm neural network (7→8→2) 2D car navigation simulation in Python/Pygame paired with a static Next.js showcase.',
    technologies: ['Python', 'NumPy', 'Pygame', 'Next.js'],
    repositoryUrl: 'https://github.com/ashishsinghbora/Project_Hub',
    demoUrl: 'https://ashishsinghbora.github.io/Project_Hub/',
  },
  {
    id: 'tl-nism-cert',
    title: 'NISM Financial Education for Young Citizens Certification',
    date: '2025-11',
    displayDate: 'Nov 2025',
    year: 2025,
    category: 'Learning',
    project: 'Certifications',
    status: 'Completed',
    maturity: 'Validated',
    shortDescription:
      'Completed Financial Education for Young Citizens issued by the National Institute of Securities Markets (Credential ID ABCF1000184).',
    technologies: ['Investment Planning', 'Financial Literacy'],
    articleUrl: '/about#certifications',
  },
  {
    id: 'tl-gcp-genai-cert',
    title: 'Google Cloud Introduction to Generative AI Badge',
    date: '2024-08',
    displayDate: 'Aug 2024',
    year: 2024,
    category: 'Learning',
    project: 'Certifications',
    status: 'Completed',
    maturity: 'Validated',
    shortDescription:
      'Earned Google Cloud Skills Boost public badge #10397407 covering foundational generative AI concepts.',
    technologies: ['Generative AI', 'Google Cloud'],
    demoUrl: 'https://www.cloudskillsboost.google/public_profiles/7b87c15d-80cc-423a-83d0-089cb295e9ae/badges/10397407',
  },
  {
    id: 'tl-hp-life-cert',
    title: 'HP LIFE Effective Leadership Certification',
    date: '2024-07',
    displayDate: 'Jul 2024',
    year: 2024,
    category: 'Learning',
    project: 'Certifications',
    status: 'Completed',
    maturity: 'Validated',
    shortDescription: 'Completed Effective Leadership program through HP LIFE.',
    technologies: ['Leadership', 'Adaptability'],
    articleUrl: '/about#certifications',
  },
  {
    id: 'tl-magicloder-init',
    title: 'Created Magicloder (Later Architected in Go + Tauri v2)',
    date: '2024-05-01',
    displayDate: '01 May 2024',
    year: 2024,
    category: 'Projects',
    project: 'Magicloder',
    status: 'In Progress',
    maturity: 'Started',
    shortDescription:
      'Originally started as a Python video downloader; later expanded into a Go 1.27 concurrent engine with SQLite persistence, OpenAPI spec, and Tauri v2 desktop frontend.',
    technologies: ['Go', 'SQLite', 'OpenAPI', 'Tauri v2', 'React'],
    repositoryUrl: 'https://github.com/ashishsinghbora/Magicloder',
  },
  {
    id: 'tl-btech-start',
    title: 'Started B.Tech in Computer Science & Engineering',
    date: '2023-08',
    displayDate: '2023 (Approx.)',
    year: 2023,
    category: 'Learning',
    project: 'Education',
    status: 'In Progress',
    maturity: 'Started',
    major: true,
    shortDescription:
      'Began B.Tech CSE undergraduate studies at Uttarakhand Technical University (expected graduation 2027).',
    technologies: ['Computer Science', 'Operating Systems', 'Algorithms'],
  },
];

export const timelineCategories: TimelineCategory[] = [
  'Projects',
  'Research',
  'Open Source',
  'Cybersecurity',
  'AI / Machine Learning',
  'Linux / Systems',
  'Hardware',
  'Learning',
];

export const timelineStatuses: TimelineStatus[] = [
  'Completed',
  'In Progress',
  'Research',
  'Paused',
  'Archived',
];

export const timelineMaturities: TimelineMaturity[] = ['Started', 'Implemented', 'Validated', 'Released'];
