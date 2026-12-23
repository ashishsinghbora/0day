/**
 * Build-time snapshot refresher for public GitHub repositories and Medium RSS.
 * Run manually via: npm run refresh:data
 *
 * Uses only public endpoints (no private credentials embedded in client JS).
 * Gracefully preserves the existing snapshot when offline or rate-limited.
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const USERNAME = process.env.GITHUB_USERNAME || 'ashishsinghbora';
const ORG_NAME = process.env.GITHUB_ORG || 'StellarResearch';
const MEDIUM_FEED = process.env.MEDIUM_FEED || `https://medium.com/feed/@${USERNAME}`;
const OUT_FILE = path.resolve('src/data/github-snapshot.json');

const HEADERS = {
  'User-Agent': 'ashish-portfolio-snapshot/1.0',
  Accept: 'application/vnd.github+json',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

async function fetchPaginatedRepos(url) {
  const results = [];
  for (let page = 1; page <= 10; page++) {
    const sep = url.includes('?') ? '&' : '?';
    const res = await fetch(`${url}${sep}per_page=100&page=${page}`, { headers: HEADERS });
    if (res.status === 403 || res.status === 429) {
      throw new Error(`GitHub rate limit hit (${res.status}) on ${url}`);
    }
    if (!res.ok) {
      throw new Error(`GitHub API error ${res.status} on ${url}`);
    }
    const batch = await res.json();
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
        pushed_at: r.pushed_at || '',
        stargazers_count: r.stargazers_count ?? 0,
      });
    }
    if (batch.length < 100) break;
  }
  return results;
}

async function fetchMediumTitles() {
  const res = await fetch(MEDIUM_FEED, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ashish-portfolio-snapshot/1.0)' },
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

async function main() {
  try {
    const [userRepos, orgRepos, medium] = await Promise.all([
      fetchPaginatedRepos(`https://api.github.com/users/${USERNAME}/repos?sort=updated`),
      fetchPaginatedRepos(`https://api.github.com/orgs/${ORG_NAME}/repos?sort=updated`).catch(() => []),
      fetchMediumTitles().catch(() => []),
    ]);

    const snapshot = {
      generatedAt: new Date().toISOString(),
      user: USERNAME,
      org: ORG_NAME,
      userRepos,
      orgRepos,
      medium,
    };

    await fs.writeFile(OUT_FILE, JSON.stringify(snapshot, null, 2) + '\n', 'utf8');
    console.log(`Updated ${OUT_FILE}: ${userRepos.length} user repos, ${orgRepos.length} org repos, ${medium.length} Medium posts.`);
  } catch (err) {
    console.warn(`Snapshot refresh skipped (keeping existing fallback data): ${err.message}`);
  }
}

main();
