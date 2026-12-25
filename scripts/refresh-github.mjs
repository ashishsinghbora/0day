/**
 * Build-time snapshot refresher for public GitHub repositories, releases,
 * languages, GraphQL contributions (when GITHUB_TOKEN is provided), and Medium RSS.
 *
 * Run manually via: npm run refresh:data
 * Scheduled via: .github/workflows/refresh-data.yml
 *
 * Never embeds credentials in client-side JS and never fabricates metrics on failure:
 * if an endpoint fails or hits rate limits, the previous snapshot file is preserved.
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const USERNAME = process.env.GITHUB_USERNAME || 'ashishsinghbora';
const ORG_NAME = process.env.GITHUB_ORG || 'StellarResearch';
const MEDIUM_FEED = process.env.MEDIUM_FEED || `https://medium.com/feed/@${USERNAME}`;
const OUT_FILE = path.resolve('src/data/github-snapshot.json');
const CONTRIB_FILE = path.resolve('src/data/contributions-snapshot.json');

const HEADERS = {
  'User-Agent': '0day-portfolio-snapshot/2.0',
  Accept: 'application/vnd.github+json',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

const RELEASE_REPOS = [
  `${USERNAME}/Flashcore`,
  `${USERNAME}/Void`,
  `${USERNAME}/ETS`,
  `${USERNAME}/LinkVault`,
  `${USERNAME}/Samanvaya`,
  `${USERNAME}/EDA-Agent`,
  `${ORG_NAME}/ARL`,
  `${ORG_NAME}/OnionScan`,
];

async function fetchJson(url) {
  const res = await fetch(url, { headers: HEADERS });
  if (res.status === 403 || res.status === 429) {
    throw new Error(`GitHub rate limit (${res.status}) on ${url}`);
  }
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} on ${url}`);
  }
  return res.json();
}

async function fetchPaginatedRepos(url) {
  const results = [];
  for (let page = 1; page <= 10; page++) {
    const sep = url.includes('?') ? '&' : '?';
    const batch = await fetchJson(`${url}${sep}per_page=100&page=${page}`);
    if (!Array.isArray(batch) || batch.length === 0) break;
    for (const r of batch) {
      results.push({
        name: r.name,
        full_name: r.full_name,
        html_url: r.html_url,
        homepage: r.homepage || '',
        description: r.description || '',
        language: r.language || '',
        topics: Array.isArray(r.topics) ? r.topics : [],
        fork: Boolean(r.fork),
        archived: Boolean(r.archived),
        created_at: r.created_at || '',
        pushed_at: r.pushed_at || '',
        stargazers_count: r.stargazers_count ?? 0,
        forks_count: r.forks_count ?? 0,
        license: r.license?.spdx_id && r.license.spdx_id !== 'NOASSERTION' ? r.license.spdx_id : '',
      });
    }
    if (batch.length < 100) break;
  }
  return results;
}

async function fetchRecentReleases() {
  const releases = [];
  for (const fullName of RELEASE_REPOS) {
    try {
      const items = await fetchJson(`https://api.github.com/repos/${fullName}/releases?per_page=2`);
      if (Array.isArray(items)) {
        for (const rel of items) {
          releases.push({
            repo: fullName,
            tag_name: rel.tag_name,
            name: rel.name || rel.tag_name,
            published_at: rel.published_at || '',
            html_url: rel.html_url,
          });
        }
      }
    } catch {
      // Skip individual release fetch errors without discarding snapshot
    }
  }
  return releases.sort((a, b) => (b.published_at || '').localeCompare(a.published_at || '')).slice(0, 10);
}

async function fetchMediumTitles() {
  const res = await fetch(MEDIUM_FEED, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; 0day-portfolio-snapshot/2.0)' },
  });
  if (!res.ok) throw new Error(`Medium RSS returned ${res.status}`);
  const xml = await res.text();
  const items = [];
  const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
  for (const item of itemMatches) {
    const pick = (tag) => {
      const m = item.match(new RegExp(`<${tag}[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?<\\/${tag}>`));
      return m ? m[1].trim() : '';
    };
    items.push({
      title: pick('title'),
      url: pick('link').split('?')[0],
      pubDate: pick('pubDate'),
    });
  }
  return items;
}

async function refreshContributionsGraphQL() {
  if (!process.env.GITHUB_TOKEN) {
    console.log('No GITHUB_TOKEN set; preserving existing contributions-snapshot.json.');
    return false;
  }

  const query = `
    query($login: String!) {
      user(login: $login) {
        repositoriesContributedTo(first: 1, includeUserRepositories: false, contributionTypes: [COMMIT, ISSUE, PULL_REQUEST, PULL_REQUEST_REVIEW]) {
          totalCount
        }
        contributionsCollection {
          totalCommitContributions
          totalIssueContributions
          totalPullRequestContributions
          totalPullRequestReviewContributions
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
          commitContributionsByRepository(maxRepositories: 20) {
            repository { nameWithOwner url isPrivate }
            contributions { totalCount }
          }
        }
      }
      mergedExternal: search(query: "author:${USERNAME} is:pr is:merged -user:${USERNAME}", type: ISSUE, first: 1) {
        issueCount
      }
      openExternal: search(query: "author:${USERNAME} is:pr is:open -user:${USERNAME}", type: ISSUE, first: 1) {
        issueCount
      }
    }
  `;

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { ...HEADERS, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables: { login: USERNAME } }),
  });

  if (!res.ok) {
    throw new Error(`GraphQL HTTP ${res.status}`);
  }
  const payload = await res.json();
  if (payload.errors?.length) {
    throw new Error(`GraphQL error: ${payload.errors[0].message}`);
  }

  const u = payload.data?.user;
  if (!u) throw new Error('GraphQL user node missing');
  const cc = u.contributionsCollection;
  const cal = cc.contributionCalendar;
  const levelMap = {
    NONE: 0,
    FIRST_QUARTILE: 1,
    SECOND_QUARTILE: 2,
    THIRD_QUARTILE: 3,
    FOURTH_QUARTILE: 4,
  };

  const weeks = cal.weeks.map((w) =>
    w.contributionDays.map((d) => ({
      d: d.date,
      c: d.contributionCount,
      l: levelMap[d.contributionLevel] ?? 0,
    }))
  );

  const flat = cal.weeks.flatMap((w) => w.contributionDays);
  const monthlyMap = new Map();
  let longest = 0;
  let current = 0;
  let busiest = { date: '', count: 0 };

  for (const day of flat) {
    const ym = day.date.slice(0, 7);
    monthlyMap.set(ym, (monthlyMap.get(ym) || 0) + day.contributionCount);
    if (day.contributionCount > 0) {
      current += 1;
      longest = Math.max(longest, current);
    } else {
      current = 0;
    }
    if (day.contributionCount > busiest.count) {
      busiest = { date: day.date, count: day.contributionCount };
    }
  }

  const contribOut = {
    fetchedAt: new Date().toISOString().slice(0, 10),
    totalContributions: cal.totalContributions,
    totals: {
      commits: cc.totalCommitContributions,
      prs: cc.totalPullRequestContributions,
      issues: cc.totalIssueContributions,
      reviews: cc.totalPullRequestReviewContributions,
      externalMergedPRs: payload.data.mergedExternal?.issueCount ?? 0,
      externalOpenPRs: payload.data.openExternal?.issueCount ?? 0,
      externalRepos: u.repositoriesContributedTo?.totalCount ?? 0,
    },
    streaks: {
      longest,
      current,
      activeDays: flat.filter((d) => d.contributionCount > 0).length,
      busiestDay: busiest,
    },
    monthly: Array.from(monthlyMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, count]) => ({ month, count })),
    topRepos: cc.commitContributionsByRepository
      .filter((item) => !item.repository.isPrivate)
      .slice(0, 12)
      .map((item) => ({
        name: item.repository.nameWithOwner,
        url: item.repository.url,
        commits: item.contributions.totalCount,
      })),
    weeks,
  };

  await fs.writeFile(CONTRIB_FILE, JSON.stringify(contribOut, null, 2) + '\n', 'utf8');
  console.log(`Updated ${CONTRIB_FILE}: ${cal.totalContributions} contributions.`);
  return true;
}

async function readFallback(file) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'));
  } catch {
    return null;
  }
}

async function main() {
  const prev = await readFallback(OUT_FILE);
  try {
    const [userRepos, orgRepos, releases, medium] = await Promise.all([
      fetchPaginatedRepos(`https://api.github.com/users/${USERNAME}/repos?sort=updated`),
      fetchPaginatedRepos(`https://api.github.com/orgs/${ORG_NAME}/repos?sort=updated`).catch(() => prev?.orgRepos || []),
      fetchRecentReleases().catch(() => prev?.releases || []),
      fetchMediumTitles().catch(() => prev?.medium || []),
    ]);

    const snapshot = {
      generatedAt: new Date().toISOString(),
      user: USERNAME,
      org: ORG_NAME,
      userRepos,
      orgRepos,
      releases,
      medium,
    };

    await fs.writeFile(OUT_FILE, JSON.stringify(snapshot, null, 2) + '\n', 'utf8');
    console.log(
      `Updated ${OUT_FILE}: ${userRepos.length} user repos, ${orgRepos.length} org repos, ${releases.length} releases, ${medium.length} Medium posts.`
    );
  } catch (err) {
    console.warn(`GitHub REST refresh skipped (preserving existing snapshot): ${err.message}`);
  }

  try {
    await refreshContributionsGraphQL();
  } catch (err) {
    console.warn(`GitHub GraphQL refresh skipped (preserving existing snapshot): ${err.message}`);
  }
}

main();
