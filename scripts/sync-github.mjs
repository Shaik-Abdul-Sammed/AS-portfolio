#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const GITHUB_USERNAME = 'Shaik-Abdul-Sammed';
const OUTPUT_PATH = path.join(ROOT, 'src', 'data', 'github.generated.json');
const PORTFOLIO_DATA_PATH = path.join(ROOT, 'src', 'data', 'portfolioData.js');

const isCheckMode = process.argv.includes('--check');

function getFeaturedSlugs() {
  const source = fs.readFileSync(PORTFOLIO_DATA_PATH, 'utf8');
  const match = source.match(/export\s+const\s+FEATURED\s*=\s*\[([\s\S]*?)\];/);
  if (!match) return [];
  return [...match[1].matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1]);
}

function buildHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'as-portfolio-sync',
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function fetchJson(url, headers) {
  const response = await fetch(url, { headers });
  if (!response.ok) {
    throw new Error(`GitHub API ${response.status} for ${url}`);
  }
  return response.json();
}

function mapRepo(repo) {
  return {
    slug: repo.name,
    name: repo.name,
    description: repo.description || null,
    html_url: repo.html_url,
    language: repo.language || null,
    stargazers_count: repo.stargazers_count ?? 0,
    forks_count: repo.forks_count ?? 0,
    pushed_at: repo.pushed_at || repo.updated_at || null,
    homepage: repo.homepage ? repo.homepage.trim() : null,
    topics: Array.isArray(repo.topics) ? repo.topics : [],
  };
}

function verifyFeatured(repos, sourceLabel) {
  const featuredSlugs = getFeaturedSlugs();
  const repoSet = new Set(repos.map((r) => r.slug));
  const missing = featuredSlugs.filter((slug) => !repoSet.has(slug));

  if (missing.length > 0) {
    console.error(
      `[sync-github] ERROR: Missing FEATURED repo(s) in ${sourceLabel}: ${missing.join(', ')}`
    );
    return false;
  }

  console.log(
    `[sync-github] OK: All ${featuredSlugs.length} FEATURED repos verified against ${sourceLabel}.`
  );
  return true;
}

async function main() {
  const headers = buildHeaders();
  const userUrl = `https://api.github.com/users/${GITHUB_USERNAME}`;
  const reposUrl = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`;

  try {
    const [user, rawRepos] = await Promise.all([
      fetchJson(userUrl, headers),
      fetchJson(reposUrl, headers),
    ]);

    if (!Array.isArray(rawRepos)) {
      throw new Error('Expected an array of repositories from GitHub API.');
    }

    const repos = rawRepos
      .map(mapRepo)
      .sort((a, b) => String(b.pushed_at || '').localeCompare(String(a.pushed_at || '')));

    if (isCheckMode) {
      const ok = verifyFeatured(repos, 'live GitHub API');
      process.exit(ok ? 0 : 1);
    }

    const snapshot = {
      synced_at: new Date().toISOString(),
      user: {
        login: user.login,
        name: user.name || user.login,
        html_url: user.html_url,
        public_repos: user.public_repos ?? repos.length,
        followers: user.followers ?? 0,
        bio: user.bio || null,
      },
      repos,
    };

    fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
    fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
    console.log(`[sync-github] Synced ${repos.length} repositories to src/data/github.generated.json.`);
    verifyFeatured(repos, 'live GitHub API');
  } catch (err) {
    console.warn(`[sync-github] WARNING: ${err.message}`);

    if (isCheckMode) {
      if (fs.existsSync(OUTPUT_PATH)) {
        const cached = JSON.parse(fs.readFileSync(OUTPUT_PATH, 'utf8'));
        const cachedRepos = Array.isArray(cached.repos) ? cached.repos : [];
        console.warn('[sync-github] Falling back to committed src/data/github.generated.json for --check.');
        const ok = verifyFeatured(cachedRepos, 'cached github.generated.json');
        process.exit(ok ? 0 : 1);
      }
      console.error('[sync-github] ERROR: No cached github.generated.json available for --check.');
      process.exit(1);
    }

    console.warn('[sync-github] Keeping existing src/data/github.generated.json untouched.');
    process.exit(0);
  }
}

main();
