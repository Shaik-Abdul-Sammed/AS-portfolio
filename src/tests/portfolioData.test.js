import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { portfolioData, FEATURED, SECONDARY } from '../data/portfolioData';
import githubSnapshot from '../data/github.generated.json';

const ROOT = path.resolve(process.cwd());

function isBareRootDomain(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
    return parsed.pathname === '/' || parsed.pathname === '';
  } catch {
    return false;
  }
}

function collectHrefs() {
  const { profile, projects, resumeUrl } = portfolioData;
  const hrefs = [
    ...Object.values(profile.social),
    profile.contact.emailHref,
    profile.contact.phoneHref,
    profile.contact.whatsappHref,
  ];

  for (const project of projects) {
    if (project.repoUrl) hrefs.push(project.repoUrl);
    if (project.proofUrl) hrefs.push(project.proofUrl);
    if (project.demoVideoUrl) hrefs.push(project.demoVideoUrl);
  }

  if (resumeUrl) hrefs.push(resumeUrl);
  return hrefs;
}

describe('Portfolio Data & Link-Integrity Guards', () => {
  it('contains no "#", empty, or bare root-domain hrefs', () => {
    const hrefs = collectHrefs();
    expect(hrefs.length).toBeGreaterThan(0);

    for (const href of hrefs) {
      expect(typeof href).toBe('string');
      expect(href.trim()).not.toBe('');
      expect(href.trim()).not.toBe('#');
      expect(isBareRootDomain(href), `Bare root domain found: ${href}`).toBe(false);
    }
  });

  it('uses only https://, mailto:, or tel: for external/proof/contact URLs', () => {
    const hrefs = collectHrefs().filter((u) => !u.endsWith('resume.pdf'));
    for (const href of hrefs) {
      expect(
        href.startsWith('https://') ||
          href.startsWith('mailto:') ||
          href.startsWith('tel:'),
        `Invalid URL scheme: ${href}`
      ).toBe(true);
    }
  });

  it('resolves every FEATURED and SECONDARY slug to github.generated.json', () => {
    const syncedSlugs = new Set(githubSnapshot.repos.map((r) => r.slug));

    for (const slug of [...FEATURED, ...SECONDARY]) {
      expect(
        syncedSlugs.has(slug),
        `Slug "${slug}" is missing from src/data/github.generated.json`
      ).toBe(true);
    }
  });

  it('merges GitHub metadata without crashing on missing repos', () => {
    expect(portfolioData.featuredProjects).toHaveLength(FEATURED.length);
    expect(portfolioData.secondaryProjects).toHaveLength(SECONDARY.length);

    for (const project of portfolioData.projects) {
      expect(project.title).toBeTruthy();
      expect(project.problem).toBeTruthy();
      expect(project.built).toBeTruthy();
      expect(Array.isArray(project.stack)).toBe(true);
      expect(typeof project.repoAvailable).toBe('boolean');
      if (project.repoAvailable) {
        expect(project.repoUrl).toMatch(/^https:\/\/github\.com\//);
      }
    }
  });

  it('does not expose a Resume href when public/resume.pdf is missing or 0 bytes', () => {
    const resumePath = path.join(ROOT, 'public', 'resume.pdf');
    const existsAndNonEmpty =
      fs.existsSync(resumePath) && fs.statSync(resumePath).size > 0;

    if (!existsAndNonEmpty) {
      expect(portfolioData.resumeUrl).toBeNull();
    } else {
      expect(portfolioData.resumeUrl).toMatch(/resume\.pdf$/);
    }
  });

  it('uses exact GitHub repo names and repo-aligned stacks for featured projects', () => {
    expect(FEATURED).toContain('DEVOPS-Shield');
    expect(FEATURED).not.toContain('DevOps-Fraud-Shield');

    const crimeNexus = portfolioData.featuredProjects.find(
      (p) => p.slug === 'CRIMENEXUS'
    );
    expect(crimeNexus).toBeDefined();
    expect(crimeNexus.stack).toContain('TypeScript');
    expect(crimeNexus.github.language).toBe('TypeScript');
    expect(portfolioData.profile.contact.email).toBe('abdulswammed@gmail.com');

    // Ensure no conflicting alternate email leaks into serialized portfolio data
    const serialized = JSON.stringify(portfolioData);
    expect(serialized).not.toContain('samm41236@gmail.com');
  });

  it('validates github.generated.json repository schema', () => {
    expect(Array.isArray(githubSnapshot.repos)).toBe(true);
    expect(githubSnapshot.repos.length).toBeGreaterThan(0);
    for (const repo of githubSnapshot.repos) {
      expect(typeof repo.slug).toBe('string');
      expect(repo.html_url).toMatch(/^https:\/\/github\.com\//);
      expect(repo.stargazers_count).toBeGreaterThanOrEqual(0);
      expect(repo.forks_count).toBeGreaterThanOrEqual(0);
    }
  });
});
