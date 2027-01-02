import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, GitFork, Star, AlertTriangle, ChevronDown, ChevronUp, Sparkles, Search } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

function ArchitectureDiagram({ steps, title }) {
  if (!Array.isArray(steps) || steps.length === 0) return null;
  const width = 560;
  const boxW = 112;
  const gap = (width - steps.length * boxW) / Math.max(1, steps.length - 1);

  return (
    <div
      className="overflow-x-auto rounded-[6px] border p-3"
      style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-canvas)' }}
    >
      <svg
        viewBox={`0 0 ${width} 68`}
        className="h-auto w-full min-w-[460px]"
        role="img"
        aria-label={`${title} architecture flow: ${steps.join(' to ')}`}
      >
        {steps.map((label, i) => {
          const x = i * (boxW + gap);
          const isLast = i === steps.length - 1;
          return (
            <g key={label}>
              <rect
                x={x}
                y={14}
                width={boxW}
                height={40}
                rx={4}
                fill="var(--bg-surface)"
                stroke={isLast ? 'var(--accent-signal)' : 'var(--border-strong)'}
                strokeWidth={1}
              />
              <text
                x={x + boxW / 2}
                y={38}
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="10.5"
                fontFamily="var(--font-mono)"
              >
                {label}
              </text>
              {!isLast && (
                <line
                  x1={x + boxW}
                  y1={34}
                  x2={x + boxW + gap}
                  y2={34}
                  stroke="var(--accent-signal)"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="8"
                    to="0"
                    dur="0.8s"
                    repeatCount="indefinite"
                  />
                </line>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function formatShortDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toISOString().slice(0, 10);
}

export default function Projects() {
  const { featuredProjects, secondaryProjects, githubSyncedAt } = portfolioData;
  const [activeDomain, setActiveDomain] = useState('All');
  const [featuredDomain, setFeaturedDomain] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [openCase, setOpenCase] = useState('DEVOPS-Shield');

  const featuredDomains = useMemo(
    () => ['All', ...new Set(featuredProjects.map((p) => p.domain))],
    [featuredProjects]
  );

  const filteredFeatured = useMemo(() => {
    if (featuredDomain === 'All') return featuredProjects;
    return featuredProjects.filter((p) => p.domain === featuredDomain);
  }, [featuredDomain, featuredProjects]);

  const domains = useMemo(
    () => ['All', ...new Set(secondaryProjects.map((p) => p.domain))],
    [secondaryProjects]
  );

  const filteredSecondary = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = secondaryProjects.filter((p) => {
      const domainOk = activeDomain === 'All' || p.domain === activeDomain;
      if (!domainOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.built.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
    if (sortBy === 'stars') {
      return [...list].sort((a, b) => (b.github.stars ?? 0) - (a.github.stars ?? 0));
    }
    if (sortBy === 'forks') {
      return [...list].sort((a, b) => (b.github.forks ?? 0) - (a.github.forks ?? 0));
    }
    return [...list].sort((a, b) =>
      String(b.github.pushedAt || '').localeCompare(String(a.github.pushedAt || ''))
    );
  }, [activeDomain, searchQuery, sortBy, secondaryProjects]);

  return (
    <>
      {/* 02 / Featured Work */}
      <section id="work" className="section-rule py-16 sm:py-24">
        <div className="container-console">
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p
                className="font-mono-telemetry mb-2 text-[11px] uppercase tracking-[0.08em]"
                style={{ color: 'var(--accent-signal)' }}
              >
                01 / Selected Work
              </p>
              <h2
                className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-tight tracking-[-0.025em]"
                style={{ color: 'var(--text-primary)' }}
              >
                Featured Projects
              </h2>
            </div>
            {githubSyncedAt && (
              <p className="font-mono-telemetry text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Synced from GitHub: {formatShortDate(githubSyncedAt)}
              </p>
            )}
          </div>

          <div className="mb-6 flex flex-wrap gap-1.5" role="group" aria-label="Filter featured projects by domain">
            {featuredDomains.map((domain) => {
              const active = featuredDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setFeaturedDomain(domain)}
                  aria-pressed={active}
                  className="console-btn font-mono-telemetry rounded-[4px] border px-2.5 py-1 text-[11px] uppercase tracking-[0.05em]"
                  style={{
                    borderColor: active ? 'var(--accent-signal)' : 'var(--border-hairline)',
                    backgroundColor: active ? 'var(--accent-signal-tint)' : 'var(--bg-surface)',
                    color: active ? 'var(--accent-signal)' : 'var(--text-secondary)',
                  }}
                >
                  {domain}
                </button>
              );
            })}
          </div>

          <div className="space-y-6">
            {filteredFeatured.map((project, idx) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -18 : 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="console-card rounded-[8px] border p-6 sm:p-8"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                  animationDelay: `${idx * 70}ms`,
                }}
              >
                <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b pb-5" style={{ borderColor: 'var(--border-hairline)' }}>
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-2.5">
                      <span
                        className="font-mono-telemetry text-[11px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        0{idx + 1}
                      </span>
                      <h3
                        className="text-xl sm:text-2xl font-bold tracking-[-0.02em]"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {project.title}
                      </h3>
                      <span
                        className="font-mono-telemetry rounded-[4px] border px-2 py-0.5 text-[10px] uppercase tracking-[0.06em]"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-secondary)',
                          backgroundColor: 'var(--bg-elevated)',
                        }}
                      >
                        {project.domain}
                      </span>
                    </div>

                    {project.repoAvailable ? (
                      <div
                        className="font-mono-telemetry flex flex-wrap items-center gap-4 text-[11px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <span>{project.github.language}</span>
                        <span className="inline-flex items-center gap-1">
                          <Star size={12} aria-hidden="true" />
                          {project.github.stars}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork size={12} aria-hidden="true" />
                          {project.github.forks}
                        </span>
                        <span>Pushed {formatShortDate(project.github.pushedAt)}</span>
                      </div>
                    ) : (
                      <span
                        className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 text-[11px]"
                        style={{
                          borderColor: 'var(--accent-alert)',
                          color: 'var(--accent-alert)',
                          backgroundColor: 'var(--accent-alert-tint)',
                        }}
                      >
                        <AlertTriangle size={12} aria-hidden="true" />
                        repo unavailable
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {project.demoVideoUrl && (
                      <a
                        href={project.demoVideoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-telemetry inline-flex items-center gap-1 rounded-[4px] border px-3 py-1.5 text-[11px] uppercase tracking-[0.05em]"
                        style={{
                          borderColor: 'var(--border-strong)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        Watch Demo
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}

                    {project.repoAvailable && project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-telemetry inline-flex items-center gap-1 rounded-[4px] border px-3 py-1.5 text-[11px] uppercase tracking-[0.05em] transition-colors"
                        style={{
                          borderColor: 'var(--border-strong)',
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        GitHub Repo
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Uniqueness callout */}
                {project.uniqueness && (
                  <div
                    className="mb-6 flex items-start gap-2.5 rounded-[6px] border px-4 py-3 text-sm"
                    style={{
                      borderColor: 'var(--accent-signal)',
                      backgroundColor: 'var(--accent-signal-tint)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Sparkles
                      size={15}
                      className="mt-0.5 shrink-0"
                      style={{ color: 'var(--accent-signal)' }}
                      aria-hidden="true"
                    />
                    <div>
                      <span
                        className="font-mono-telemetry mr-2 text-[10px] font-semibold uppercase tracking-[0.08em]"
                        style={{ color: 'var(--accent-signal)' }}
                      >
                        Uniqueness:
                      </span>
                      <span>{project.uniqueness}</span>
                    </div>
                  </div>
                )}

                {/* Problem -> What I built -> Stack -> Reproducible Proof */}
                <dl className="grid gap-6 md:grid-cols-2">
                  <div>
                    <dt
                      className="font-mono-telemetry mb-1.5 text-[11px] uppercase tracking-[0.08em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Problem
                    </dt>
                    <dd className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {project.problem}
                    </dd>
                  </div>

                  <div>
                    <dt
                      className="font-mono-telemetry mb-1.5 text-[11px] uppercase tracking-[0.08em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      What I Built
                    </dt>
                    <dd className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                      {project.built}
                    </dd>
                  </div>

                  <div>
                    <dt
                      className="font-mono-telemetry mb-2 text-[11px] uppercase tracking-[0.08em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Stack
                    </dt>
                    <dd className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-telemetry rounded-[4px] border px-2 py-0.5 text-[11px]"
                          style={{
                            borderColor: 'var(--border-hairline)',
                            backgroundColor: 'var(--bg-elevated)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </dd>
                  </div>

                  <div>
                    <dt
                      className="font-mono-telemetry mb-1.5 text-[11px] uppercase tracking-[0.08em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Reproducible Proof
                    </dt>
                    <dd className="text-sm">
                      {project.repoAvailable && project.proofUrl ? (
                        <a
                          href={project.proofUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 underline underline-offset-4"
                          style={{ color: 'var(--accent-signal)' }}
                        >
                          {project.proofLabel}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      ) : (
                        <span style={{ color: 'var(--text-muted)' }}>Repository unavailable</span>
                      )}
                    </dd>
                  </div>
                </dl>

                {/* Expandable Architecture & Engineering Case Study */}
                {project.caseStudy && (
                  <div className="mt-6 border-t pt-5" style={{ borderColor: 'var(--border-hairline)' }}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenCase((prev) => (prev === project.slug ? null : project.slug))
                      }
                      aria-expanded={openCase === project.slug}
                      className="font-mono-telemetry inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.06em]"
                      style={{ color: 'var(--accent-signal)' }}
                    >
                      {openCase === project.slug ? (
                        <ChevronUp size={14} aria-hidden="true" />
                      ) : (
                        <ChevronDown size={14} aria-hidden="true" />
                      )}
                      {openCase === project.slug
                        ? 'Hide Architecture & Trade-offs'
                        : 'Inspect Architecture & Trade-offs'}
                    </button>

                    {openCase === project.slug && (
                      <div className="mt-4 space-y-4">
                        <ArchitectureDiagram
                          steps={project.caseStudy.diagram}
                          title={project.title}
                        />
                        <div className="grid gap-4 md:grid-cols-2">
                          <div>
                            <h4 className="font-mono-telemetry mb-1.5 text-[10px] uppercase tracking-[0.08em]" style={{ color: 'var(--text-muted)' }}>
                              Constraints &amp; Decisions
                            </h4>
                            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                              {project.caseStudy.constraints}
                            </p>
                            <ul className="mt-2.5 space-y-1 text-xs leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                              {project.caseStudy.bullets.map((b) => (
                                <li key={b}>• {b}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-mono-telemetry mb-1.5 text-[10px] uppercase tracking-[0.08em]" style={{ color: 'var(--text-muted)' }}>
                              Trade-offs &amp; Next Scale Step
                            </h4>
                            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                              {project.caseStudy.tradeoff}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 / Secondary Archive */}
      <section id="archive" className="section-rule py-16 sm:py-20">
        <div className="container-console">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p
                className="font-mono-telemetry mb-2 text-[11px] uppercase tracking-[0.08em]"
                style={{ color: 'var(--accent-signal)' }}
              >
                02 / Archive
              </p>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-[-0.025em]"
                style={{ color: 'var(--text-primary)' }}
              >
                Additional Repositories
              </h2>
              <p className="font-mono-telemetry mt-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Showing {filteredSecondary.length} of {secondaryProjects.length} repositories
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter secondary repositories by domain">
            {domains.map((domain) => {
              const active = activeDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setActiveDomain(domain)}
                  aria-pressed={active}
                  className="console-btn font-mono-telemetry rounded-[4px] border px-2.5 py-1 text-[11px] uppercase tracking-[0.05em] transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent-signal)' : 'var(--border-hairline)',
                    backgroundColor: active ? 'var(--accent-signal-tint)' : 'var(--bg-surface)',
                    color: active ? 'var(--accent-signal)' : 'var(--text-secondary)',
                  }}
                >
                  {domain}
                </button>
              );
            })}
          </div>
          </div>

          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search
                size={14}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
                style={{ color: 'var(--text-muted)' }}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search repos or stack..."
                aria-label="Search additional repositories"
                className="w-full rounded-[4px] border py-1.5 pr-3 pl-8 text-xs outline-none"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>

            <div className="flex items-center gap-1.5 font-mono-telemetry text-[10px] uppercase">
              <span style={{ color: 'var(--text-muted)' }}>Sort:</span>
              {['recent', 'stars', 'forks'].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setSortBy(mode)}
                  aria-pressed={sortBy === mode}
                  className="rounded-[4px] border px-2 py-1 uppercase"
                  style={{
                    borderColor: sortBy === mode ? 'var(--accent-signal)' : 'var(--border-hairline)',
                    color: sortBy === mode ? 'var(--accent-signal)' : 'var(--text-secondary)',
                    backgroundColor: sortBy === mode ? 'var(--accent-signal-tint)' : 'var(--bg-surface)',
                  }}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div
            className="overflow-x-auto rounded-[8px] border"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr
                  className="font-mono-telemetry border-b text-[11px] uppercase tracking-[0.06em]"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-muted)',
                  }}
                >
                  <th className="px-5 py-3 font-medium">Repository</th>
                  <th className="px-5 py-3 font-medium">Domain</th>
                  <th className="px-5 py-3 font-medium">Summary</th>
                  <th className="px-5 py-3 font-medium">Activity</th>
                  <th className="px-5 py-3 font-medium text-right">Source</th>
                </tr>
              </thead>
              <tbody>
                {filteredSecondary.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
                      No repositories match your filter.{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setActiveDomain('All');
                          setSearchQuery('');
                        }}
                        className="underline underline-offset-4"
                        style={{ color: 'var(--accent-signal)' }}
                      >
                        Reset filters
                      </button>
                    </td>
                  </tr>
                )}
                {filteredSecondary.map((project) => (
                  <tr
                    key={project.slug}
                    className="border-b last:border-b-0"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <td className="px-5 py-4 align-top">
                      <div className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {project.title}
                      </div>
                      <div
                        className="font-mono-telemetry mt-0.5 text-[11px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {project.repoAvailable ? project.github.language : 'repo unavailable'}
                      </div>
                    </td>
                    <td className="px-5 py-4 align-top font-mono-telemetry text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                      {project.domain}
                    </td>
                    <td className="max-w-md px-5 py-4 align-top leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {project.built}
                    </td>
                    <td className="px-5 py-4 align-top font-mono-telemetry text-[11px] whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
                      {project.repoAvailable ? (
                        <div className="flex flex-col gap-0.5">
                          <span>
                            {project.github.stars}★ · {project.github.forks} forks
                          </span>
                          <span>{formatShortDate(project.github.pushedAt)}</span>
                        </div>
                      ) : (
                        <span style={{ color: 'var(--accent-alert)' }}>repo unavailable</span>
                      )}
                    </td>
                    <td className="px-5 py-4 align-top text-right whitespace-nowrap">
                      {project.repoAvailable && project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono-telemetry inline-flex items-center gap-1 text-xs underline-offset-4 hover:underline"
                          style={{ color: 'var(--accent-signal)' }}
                        >
                          Repo
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="font-mono-telemetry text-xs" style={{ color: 'var(--text-muted)' }}>
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
