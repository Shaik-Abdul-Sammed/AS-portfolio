import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  FileText,
  Github,
  Linkedin,
  Code2,
  Terminal,
  ShieldAlert,
  Copy,
  Check,
  MessageSquare,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const CONSOLE_EASE = [0.22, 1, 0.36, 1];

export default function Hero({ onEnterOs, compact = false }) {
  const { profile, resumeUrl, githubUser } = portfolioData;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = profile.contact.emailHref;
    }
  };

  const quickLinks = [
    { label: 'GitHub', href: profile.social.github, icon: Github },
    { label: 'LinkedIn', href: profile.social.linkedin, icon: Linkedin },
    { label: 'LeetCode', href: profile.social.leetcode, icon: Code2 },
    { label: 'HackerRank', href: profile.social.hackerrank, icon: Terminal },
    { label: 'WhatsApp', href: profile.contact.whatsappHref, icon: MessageSquare },
  ];

  return (
    <section
      id="top"
      className={compact ? 'relative py-4' : 'relative overflow-hidden py-14 sm:py-20 lg:py-24'}
    >
      {/* Subtle 1px hairline grid background — zero glow blobs */}
      {!compact && (
        <div
          className="bg-hairline-grid pointer-events-none absolute inset-0 opacity-[0.3]"
          aria-hidden="true"
          style={{
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 85%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 85%)',
          }}
        />
      )}

      <div className={compact ? 'grid gap-8 lg:grid-cols-[1fr_240px] lg:items-start' : 'container-console relative z-10 grid gap-12 lg:grid-cols-[1fr_290px] lg:items-start'}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: CONSOLE_EASE }}
          className="max-w-2xl"
        >
          <p
            className="font-mono-telemetry mb-5 inline-flex items-center gap-2 rounded-[4px] border px-2.5 py-1 text-[11px] uppercase tracking-[0.06em]"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--accent-signal)',
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-signal)' }}
              aria-hidden="true"
            />
            {profile.availability}
          </p>

          <h1
            className="mb-4 text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.03em]"
            style={{ color: 'var(--text-primary)' }}
          >
            {profile.name}
          </h1>

          <p
            className="mb-5 text-lg sm:text-xl font-medium leading-snug"
            style={{ color: 'var(--text-primary)' }}
          >
            {profile.role} at RGUKT RK Valley — backend, security &amp; ML systems.
          </p>

          <p
            className="mb-8 max-w-[60ch] text-base leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {profile.summary}
          </p>

          <div className="mb-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-[4px] px-4 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent-signal)',
                color: 'var(--bg-canvas)',
              }}
            >
              View Selected Work
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>

            {onEnterOs ? (
              <button
                type="button"
                onClick={onEnterOs}
                className="font-mono-telemetry inline-flex items-center gap-2 rounded-[4px] border px-4 py-2.5 text-xs font-medium uppercase tracking-[0.05em] transition-colors"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--accent-signal)',
                }}
              >
                <ShieldAlert size={15} aria-hidden="true" />
                Enter Play OS
              </button>
            ) : (
              !compact && (
                <a
                  href="#pipeline"
                  className="font-mono-telemetry inline-flex items-center gap-2 rounded-[4px] border px-4 py-2.5 text-xs font-medium uppercase tracking-[0.05em] transition-colors"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--accent-signal)',
                  }}
                >
                  <ShieldAlert size={15} aria-hidden="true" />
                  Play Security Game
                </a>
              )
            )}

            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[4px] border px-4 py-2.5 text-sm font-medium transition-colors"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                }}
              >
                <FileText size={15} aria-hidden="true" />
                Resume (PDF)
              </a>
            )}
          </div>

          <div
            className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-5"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <button
              type="button"
              onClick={handleCopyEmail}
              className="font-mono-telemetry inline-flex items-center gap-1.5 text-xs transition-colors hover:underline"
              style={{ color: copiedEmail ? 'var(--accent-signal)' : 'var(--text-primary)' }}
              aria-label="Copy primary email address"
            >
              {copiedEmail ? (
                <Check size={13} aria-hidden="true" />
              ) : (
                <Copy size={13} aria-hidden="true" />
              )}
              {copiedEmail ? 'Copied Email' : profile.contact.email}
            </button>
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-telemetry inline-flex items-center gap-1.5 text-xs transition-colors hover:underline"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <Icon size={13} aria-hidden="true" />
                  {item.label}
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Right telemetry spec card — clean portrait + factual metadata */}
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.08, ease: CONSOLE_EASE }}
          aria-label="Developer profile summary"
          className="overflow-hidden rounded-[8px] border"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <div className="aspect-[4/4] w-full overflow-hidden border-b" style={{ borderColor: 'var(--border-hairline)' }}>
            <img
              src={profile.photo}
              alt={`${profile.name} portrait`}
              width={290}
              height={290}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <dl className="divide-y font-mono-telemetry text-[11px]" style={{ borderColor: 'var(--border-hairline)' }}>
            <div className="flex justify-between gap-3 px-4 py-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
              <dt style={{ color: 'var(--text-muted)' }}>LOCATION</dt>
              <dd className="text-right" style={{ color: 'var(--text-primary)' }}>
                {profile.location.short}
              </dd>
            </div>
            <div className="flex justify-between gap-3 px-4 py-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
              <dt style={{ color: 'var(--text-muted)' }}>DEGREE</dt>
              <dd className="text-right" style={{ color: 'var(--text-primary)' }}>
                B.Tech CSE · Yr 3
              </dd>
            </div>
            <div className="flex justify-between gap-3 px-4 py-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
              <dt style={{ color: 'var(--text-muted)' }}>PUBLIC REPOS</dt>
              <dd className="text-right" style={{ color: 'var(--accent-signal)' }}>
                {githubUser?.public_repos ?? '—'} synced
              </dd>
            </div>
          </dl>
        </motion.aside>
      </div>
    </section>
  );
}
