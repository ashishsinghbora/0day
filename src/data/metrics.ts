import ghSnapshot from './github-snapshot.json';
import contribSnapshot from './contributions-snapshot.json';
import { projects } from './projects';

const originalUserRepos = ghSnapshot.userRepos.filter((r) => !r.fork);
const forkUserRepos = ghSnapshot.userRepos.filter((r) => r.fork);
const totalStarsPersonal = originalUserRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
const totalStarsOrg = ghSnapshot.orgRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

const publicItemizedContributions =
  contribSnapshot.totals.commits +
  contribSnapshot.totals.issues +
  contribSnapshot.totals.prs +
  contribSnapshot.totals.reviews;

const otherContributionEvents = Math.max(
  0,
  contribSnapshot.totalContributions - publicItemizedContributions
);

/**
 * Single canonical snapshot-derived metrics module so homepage, Contributions,
 * and Dashboard never duplicate or drift on counts.
 */
export const canonicalMetrics = {
  snapshotDate: ghSnapshot.generatedAt ? ghSnapshot.generatedAt.slice(0, 10) : contribSnapshot.fetchedAt,
  contribSnapshotDate: contribSnapshot.fetchedAt,
  publicUserRepos: ghSnapshot.userRepos.length,
  originalUserRepos: originalUserRepos.length,
  forkUserRepos: forkUserRepos.length,
  orgReposCount: ghSnapshot.orgRepos.length,
  indexedProjectsTotal: projects.length,
  indexedOriginalCount: projects.filter((p) => p.origin === 'original').length,
  indexedForkCount: projects.filter((p) => p.origin === 'fork').length,
  indexedOrgCount: projects.filter((p) => p.origin === 'org').length,
  starsPersonal: totalStarsPersonal,
  starsOrg: totalStarsOrg,
  starsTotal: totalStarsPersonal + totalStarsOrg,
  contributions1Y: contribSnapshot.totalContributions,
  commits1Y: contribSnapshot.totals.commits,
  issues1Y: contribSnapshot.totals.issues,
  prs1Y: contribSnapshot.totals.prs,
  reviews1Y: contribSnapshot.totals.reviews,
  publicItemized1Y: publicItemizedContributions,
  otherEvents1Y: otherContributionEvents,
  externalMergedPRs: contribSnapshot.totals.externalMergedPRs,
  externalOpenPRs: contribSnapshot.totals.externalOpenPRs,
  externalReposContributed: contribSnapshot.totals.externalRepos,
};
