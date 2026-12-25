export type ContributionKind = 'Security Report' | 'Merged PR' | 'Open PR' | 'Bug Report' | 'Review / Discussion' | 'Membership';

export interface ExternalContribution {
  repo: string;
  org: string;
  stars?: string;
  kind: ContributionKind;
  title: string;
  summary: string;
  ref: string;
  url: string;
  status: 'Merged' | 'Closed' | 'Open' | 'Member' | 'Active';
  featured?: boolean;
  date: string;
  tech: string[];
}

export const securityDisclosureHighlight: ExternalContribution = {
  repo: 'ColoredCow/portal',
  org: 'ColoredCow',
  stars: '55★',
  kind: 'Security Report',
  title: 'Public Laravel Debug Mode Exposes Sensitive Application Information',
  summary:
    'Identified and responsibly reported an exposed Laravel Ignition debug error page on the UAT HR portal visible to unauthenticated users—disclosing framework/PHP versions, internal filesystem paths, controller/source locations, stack traces, middleware, routes, Debugbar output, and request/session context.',
  ref: '#3887',
  url: 'https://github.com/ColoredCow/portal/issues/3887',
  status: 'Closed',
  featured: true,
  date: '2026-09 → Closed 2026-10',
  tech: ['Laravel', 'PHP', 'Info Disclosure', 'AppSec'],
};

export const externalContributions: ExternalContribution[] = [
  {
    repo: 'google/ax',
    org: 'Google',
    stars: '15.4k★',
    kind: 'Merged PR',
    title: 'fix(task-runner): include runner binaries in Docker context',
    summary:
      'Fixed broken make build-task-runner builds in Google’s open agentic orchestration runtime where .dockerignore excluded bin/ from the Docker build context (issue #364).',
    ref: 'PR #403',
    url: 'https://github.com/google/ax/pull/403',
    status: 'Merged',
    featured: true,
    date: '2026',
    tech: ['Go', 'Docker', 'Build Systems'],
  },
  securityDisclosureHighlight,
  {
    repo: 'TechNexusOrg/platform',
    org: 'TechNexusOrg',
    kind: 'Merged PR',
    title: '6 merged PRs — security hardening, Ed25519 credentials & redesign',
    summary:
      'Shipped production security config & GitHub trust-boundary hardening (#12), contributor integrity/privacy (#14), learning tracks (#16), internships (#18), Ed25519 cryptographic credentials (#20), and full portal redesign (#21).',
    ref: 'PR #12–#21',
    url: 'https://github.com/TechNexusOrg/platform/pull/12',
    status: 'Merged',
    featured: true,
    date: '2026-10',
    tech: ['TypeScript', 'Ed25519', 'Security', 'Next.js'],
  },
  {
    repo: 'LazyKaddu/FluxClusture',
    org: 'LazyKaddu',
    kind: 'Merged PR',
    title: 'fix(server): enforce ACK_TILE task ownership + render settings fix',
    summary:
      'Reported and patched task-ownership validation before accepting ACK_TILE messages in the WebRTC P2P compute grid (#5 / PR #16) and fixed worker render parameter ordering (#3 / PR #15).',
    ref: 'PR #15, #16',
    url: 'https://github.com/LazyKaddu/FluxClusture/pull/16',
    status: 'Merged',
    featured: true,
    date: '2026',
    tech: ['JavaScript', 'WebRTC', 'AuthZ'],
  },
  {
    repo: 'StellarResearch/ARL',
    org: 'StellarResearch',
    kind: 'Merged PR',
    title: '79 merged PRs & 60 issues — RL simulation & reproducibility',
    summary:
      'Built 6-DOF quadrotor dynamics (#267), LiDAR noise/dropout realism (#268), experiment manifests (#269), distribution-shift experiments (#270), and CI/reproducibility tooling.',
    ref: '79 PRs',
    url: 'https://github.com/StellarResearch/ARL/pull/270',
    status: 'Merged',
    featured: true,
    date: '2026',
    tech: ['Python', 'RL', 'PPO', 'Robotics'],
  },
  {
    repo: 'paperless-ngx/paperless-ngx',
    org: 'Paperless-ngx',
    stars: '49.6k★',
    kind: 'Bug Report',
    title: 'Restoring documents from trash can leave the search index stale',
    summary:
      'Identified and reported a search-index synchronization defect when restoring trashed documents so indexing stays consistent.',
    ref: 'Issue #14196',
    url: 'https://github.com/paperless-ngx/paperless-ngx/issues/14196',
    status: 'Closed',
    featured: true,
    date: '2026',
    tech: ['Python', 'Django', 'Search Index'],
  },
  {
    repo: 'NousResearch/hermes-agent',
    org: 'Nous Research',
    stars: '275.7k★',
    kind: 'Bug Report',
    title: 'Expired one-shot cron schedules retaining synthetic Slack thread origins',
    summary:
      'Reported a cron state bug where expired one-shot schedules retained synthetic Slack thread origins across execution lifecycles.',
    ref: 'Issue #117357',
    url: 'https://github.com/NousResearch/hermes-agent/issues/117357',
    status: 'Closed',
    date: '2026',
    tech: ['Python', 'Scheduling', 'Agents'],
  },
  {
    repo: 'mihonapp/mihon',
    org: 'Mihon',
    stars: '26.4k★',
    kind: 'Open PR',
    title: 'Fix missing start date when starting tracking manually',
    summary: 'Open pull request fixing missing start-date population during manual tracker setup on Android.',
    ref: 'PR #3930',
    url: 'https://github.com/mihonapp/mihon/pull/3930',
    status: 'Open',
    date: '2026',
    tech: ['Kotlin', 'Android'],
  },
  {
    repo: 'glific/glific-frontend',
    org: 'Glific',
    stars: '65★',
    kind: 'Open PR',
    title: 'fix: preserve HSM status filter on back navigation',
    summary: 'Preserves user filter state when returning to the HSM list view.',
    ref: 'PR #4179',
    url: 'https://github.com/glific/glific-frontend/pull/4179',
    status: 'Open',
    date: '2026',
    tech: ['TypeScript', 'React'],
  },
  {
    repo: 'MiyuLabs/mail',
    org: 'MiyuLabs',
    kind: 'Open PR',
    title: '6 open PRs — IMAP fuzzing, RFC fixtures, IDLE & EXPUNGE fixes',
    summary: 'Added IMAP response fuzzing (#12), MIME/RFC fixture corpus (#11), resilient IDLE lifecycle (#10), and EXPUNGE sync handling (#9).',
    ref: 'PR #9–#12+',
    url: 'https://github.com/MiyuLabs/mail/pull/12',
    status: 'Open',
    date: '2026',
    tech: ['Go', 'IMAP', 'Fuzzing'],
  },
  {
    repo: 'MiyuLabs/dispatch',
    org: 'MiyuLabs',
    kind: 'Open PR',
    title: '5 open PRs — idempotency, migrations & recovery safety',
    summary: 'Per-recipient idempotency keys (#14), versioned SQLite migrations (#12), duplicate-safe stale-job recovery (#13), and provider contract tests (#15).',
    ref: 'PR #12–#15+',
    url: 'https://github.com/MiyuLabs/dispatch/pull/14',
    status: 'Open',
    date: '2026-09',
    tech: ['Python', 'SQLite', 'Reliability'],
  },
  {
    repo: 'FireHead90544/how-cli',
    org: 'FireHead90544',
    kind: 'Merged PR',
    title: 'fix(ci): stabilize main validation and release workflow',
    summary: 'Stabilized CI validation and automated release workflows on the main branch.',
    ref: 'PR #9',
    url: 'https://github.com/FireHead90544/how-cli/pull/9',
    status: 'Merged',
    date: '2026',
    tech: ['Python', 'GitHub Actions'],
  },
  {
    repo: 'LazyKaddu/drone-diffusion-brain',
    org: 'LazyKaddu',
    kind: 'Open PR',
    title: 'fix: compute normalization stats from selected episodes only',
    summary: 'Eliminates validation data leakage in diffusion-policy normalization statistics (#7 / PR #8).',
    ref: 'PR #8',
    url: 'https://github.com/LazyKaddu/drone-diffusion-brain/pull/8',
    status: 'Open',
    date: '2026-12',
    tech: ['Python', 'PyTorch', 'ML'],
  },
  {
    repo: 'rasbt/mini-coding-agent',
    org: 'rasbt',
    stars: '1.2k★',
    kind: 'Bug Report',
    title: '3 open issues — context refresh, AGENTS.md discovery & truncation',
    summary: 'Filed reproducible issues covering post-tool workspace refresh (#15), hierarchical AGENTS.md discovery (#16), and list_files truncation signals (#17).',
    ref: 'Issues #15–#17',
    url: 'https://github.com/rasbt/mini-coding-agent/issues/15',
    status: 'Open',
    date: '2026',
    tech: ['Python', 'AI Agents'],
  },
  {
    repo: 'fossasia/fossasia.org',
    org: 'FOSSASIA',
    stars: '1.9k★',
    kind: 'Membership',
    title: 'FOSSASIA GitHub Organization Member',
    summary: 'Verified member of the FOSSASIA open-source community organization (fossasia/member#118 & fossasia/fossasia.org#927).',
    ref: 'Member #118',
    url: 'https://github.com/fossasia/member/issues/118',
    status: 'Member',
    date: '2026',
    tech: ['Open Source', 'Community'],
  },
];

export interface SelectedContribution {
  repo: string;
  maintainer: string;
  ref: string;
  url: string;
  finalStatus: 'Merged' | 'Closed' | 'Open' | 'Member';
  problemDiscovered: string;
  investigation: string;
  fixOrReport: string;
  tech: string[];
}

/**
 * 10 curated contributions prioritized for security & engineering significance.
 * Every status matches live GitHub state observed during inspection (2026-12-23/25).
 */
export const selectedContributions: SelectedContribution[] = [
  {
    repo: 'ColoredCow/portal',
    maintainer: 'ColoredCow',
    ref: 'Issue #3887',
    url: 'https://github.com/ColoredCow/portal/issues/3887',
    finalStatus: 'Closed',
    problemDiscovered: 'Unauthenticated UAT HR portal exposed full Laravel Ignition debug error pages.',
    investigation: 'Reviewed the reachable error response and cataloged leaked metadata: PHP/Laravel versions, internal paths, routes, middleware, Debugbar telemetry, and request/session context.',
    fixOrReport: 'Filed structured responsible-disclosure issue with reproduction context and remediation steps to disable debug mode on reachable environments.',
    tech: ['Laravel', 'PHP', 'AppSec'],
  },
  {
    repo: 'google/ax',
    maintainer: 'Google',
    ref: 'PR #403',
    url: 'https://github.com/google/ax/pull/403',
    finalStatus: 'Merged',
    problemDiscovered: 'make build-task-runner failed because .dockerignore excluded bin/ from the Docker build context (issue #364).',
    investigation: 'Traced Dockerfile.task-runner COPY instructions against .dockerignore negation rules.',
    fixOrReport: 'Updated Docker context inclusion rules so runner binaries are present during image build; merged upstream the same day.',
    tech: ['Go', 'Docker', 'Build Systems'],
  },
  {
    repo: 'TechNexusOrg/platform',
    maintainer: 'TechNexusOrg',
    ref: 'PR #12',
    url: 'https://github.com/TechNexusOrg/platform/pull/12',
    finalStatus: 'Merged',
    problemDiscovered: 'Production configuration and GitHub trust boundaries needed tighter validation.',
    investigation: 'Audited configuration defaults and webhook/auth trust assumptions across the contributor platform.',
    fixOrReport: 'Hardened production config and GitHub trust boundaries (followed by 5 additional merged PRs including Ed25519 credential signing in #20).',
    tech: ['TypeScript', 'Ed25519', 'AppSec'],
  },
  {
    repo: 'LazyKaddu/FluxClusture',
    maintainer: 'LazyKaddu',
    ref: 'PR #16',
    url: 'https://github.com/LazyKaddu/FluxClusture/pull/16',
    finalStatus: 'Merged',
    problemDiscovered: 'Server accepted ACK_TILE messages without validating worker task ownership (issue #5).',
    investigation: 'Reviewed WebSocket coordinator task state handling for unauthorized completion acknowledgments.',
    fixOrReport: 'Enforced task-ownership verification before accepting ACK_TILE updates; closed security issue #5.',
    tech: ['JavaScript', 'WebRTC', 'AuthZ'],
  },
  {
    repo: 'paperless-ngx/paperless-ngx',
    maintainer: 'Paperless-ngx',
    ref: 'Issue #14196',
    url: 'https://github.com/paperless-ngx/paperless-ngx/issues/14196',
    finalStatus: 'Closed',
    problemDiscovered: 'Restoring documents from trash could leave the search index stale.',
    investigation: 'Analyzed document lifecycle transitions between trash state and index synchronization.',
    fixOrReport: 'Submitted reproducible bug report documenting the stale-index condition; issue closed.',
    tech: ['Python', 'Django', 'Search'],
  },
  {
    repo: 'NousResearch/hermes-agent',
    maintainer: 'Nous Research',
    ref: 'Issue #117357',
    url: 'https://github.com/NousResearch/hermes-agent/issues/117357',
    finalStatus: 'Closed',
    problemDiscovered: 'Expired one-shot cron schedules could retain synthetic Slack thread origins.',
    investigation: 'Examined cron cleanup behavior for origin metadata attached to completed one-shot jobs.',
    fixOrReport: 'Documented the retained-state defect in issue #117357; issue closed.',
    tech: ['Python', 'Scheduling'],
  },
  {
    repo: 'google/ax',
    maintainer: 'Google',
    ref: 'PR #405 Review',
    url: 'https://github.com/google/ax/pull/405',
    finalStatus: 'Merged',
    problemDiscovered: 'Controller PR translating TaskSpec.resources.limits to ActorTemplate (#369).',
    investigation: 'Reviewed resource-limit mapping edge cases and posted 4 technical review comments.',
    fixOrReport: 'PR merged upstream after review discussion (2026-10-19).',
    tech: ['Go', 'Code Review'],
  },
  {
    repo: 'MiyuLabs/mail',
    maintainer: 'MiyuLabs',
    ref: 'PR #12',
    url: 'https://github.com/MiyuLabs/mail/pull/12',
    finalStatus: 'Open',
    problemDiscovered: 'IMAP response parser lacked fuzzing coverage against malformed server input.',
    investigation: 'Mapped parser entry points and crafted RFC/MIME fixture edge cases.',
    fixOrReport: 'Submitted Go fuzz tests for IMAP response parsing (alongside open PRs #9–#11 for IDLE, EXPUNGE, and fixtures).',
    tech: ['Go', 'IMAP', 'Fuzzing'],
  },
  {
    repo: 'MiyuLabs/dispatch',
    maintainer: 'MiyuLabs',
    ref: 'PR #13',
    url: 'https://github.com/MiyuLabs/dispatch/pull/13',
    finalStatus: 'Open',
    problemDiscovered: 'Stale sending-job recovery risked duplicate email delivery during crash restarts.',
    investigation: 'Traced job-state transitions between claiming, sending, and recovery sweeps.',
    fixOrReport: 'Submitted PR #13 for duplicate-safe recovery (plus open PRs #12, #14, #15 for migrations, idempotency, and contract tests).',
    tech: ['Python', 'SQLite', 'Reliability'],
  },
  {
    repo: 'LazyKaddu/drone-diffusion-brain',
    maintainer: 'LazyKaddu',
    ref: 'PR #8',
    url: 'https://github.com/LazyKaddu/drone-diffusion-brain/pull/8',
    finalStatus: 'Open',
    problemDiscovered: 'Normalization statistics risked validation data leakage across episodes (issue #7).',
    investigation: 'Checked dataset splitting order prior to computing mean/std scaling stats.',
    fixOrReport: 'Opened PR #8 restricting normalization calculation strictly to selected training episodes.',
    tech: ['Python', 'PyTorch', 'ML'],
  },
];

export interface EcosystemParticipation {
  repo: string;
  stars: string;
  pr: string;
  topic: string;
  url: string;
  language: string;
}

/**
 * Major repositories where Ashish participated in review/discussion (explicitly
 * labeled as Review / Discussion rather than authored PRs).
 */
export const ecosystemReviews: EcosystemParticipation[] = [
  {
    repo: 'openclaw/openclaw',
    stars: '396.6k★',
    pr: '#153989',
    topic: 'Preserve operator authority through queued and child runs',
    url: 'https://github.com/openclaw/openclaw/pull/153989',
    language: 'TypeScript',
  },
  {
    repo: 'google/ax',
    stars: '15.4k★',
    pr: '#405',
    topic: 'Apply Task resource limits to the ActorTemplate (#369 review)',
    url: 'https://github.com/google/ax/pull/405',
    language: 'Go',
  },
  {
    repo: 'pola-rs/polars',
    stars: '40.8k★',
    pr: '#29418',
    topic: 'Avoid restarting predicate pushdown when non-pushable',
    url: 'https://github.com/pola-rs/polars/pull/29418',
    language: 'Rust',
  },
  {
    repo: 'nautechsystems/nautilus_trader',
    stars: '32.6k★',
    pr: '#5043',
    topic: 'Lookback window declaration on Kraken bounded mass status',
    url: 'https://github.com/nautechsystems/nautilus_trader/pull/5043',
    language: 'Rust',
  },
  {
    repo: 'coder/coder',
    stars: '17.7k★',
    pr: '#29665',
    topic: 'Enforce workspace template authorization in singleWorkspaceData',
    url: 'https://github.com/coder/coder/pull/29665',
    language: 'Go',
  },
  {
    repo: 'GreptimeTeam/greptimedb',
    stars: '6.9k★',
    pr: '#9286',
    topic: 'Populate physical metric table column IDs',
    url: 'https://github.com/GreptimeTeam/greptimedb/pull/9286',
    language: 'Rust',
  },
];
