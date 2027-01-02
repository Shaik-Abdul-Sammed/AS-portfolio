import { useEffect, useState } from 'react';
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
const GLYPHS = '01/#<>[]_';

function useScrambleText(target, active = true) {
  const [text, setText] = useState(target);

  useEffect(() => {
    if (!active) {
      setText(target);
      return undefined;
    }
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setText(target);
      return undefined;
    }

    let frame = 0;
    const totalFrames = 18;
    const id = setInterval(() => {
      frame += 1;
      const revealCount = Math.floor((frame / totalFrames) * target.length);
      const next = target
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < revealCount) return target[idx];
          return GLYPHS[(frame + idx * 3) % GLYPHS.length];
        })
        .join('');
      setText(next);
      if (frame >= totalFrames) {
        setText(target);
        clearInterval(id);
      }
    }, 32);

    return () => clearInterval(id);
  }, [target, active]);

  return text;
}

export default function Hero({ onEnterOs, onOpenWeddingCard, compact = false }) {
  const { profile, resumeUrl, githubUser } = portfolioData;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const decodedName = useScrambleText(profile.name, !compact);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = profile.contact.emailHref;
    }
  };

  const handleTiltMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 8 });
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
      className={compact ? 'relative py-3' : 'relative overflow-hidden py-8 sm:py-10 lg:py-12'}
    >
      <div
        className={
          compact
            ? 'grid gap-6 lg:grid-cols-[1fr_240px] lg:items-center'
            : 'container-console relative z-10 grid gap-8 lg:grid-cols-[1fr_290px] lg:items-center'
        }
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: CONSOLE_EASE }}
          className="max-w-2xl rounded-[10px] p-1"
          style={
            compact
              ? undefined
              : {
                  background:
                    'radial-gradient(ellipse at 25% 40%, rgba(4, 6, 10, 0.72) 0%, rgba(4, 6, 10, 0.38) 65%, transparent 100%)',
                }
          }
        >
          <p
            className="font-mono-telemetry mb-3 inline-flex items-center gap-2 rounded-[4px] border px-2.5 py-1 text-[11px] uppercase tracking-[0.06em]"
            style={{
              borderColor: 'var(--accent-signal)',
              backgroundColor: 'rgba(10, 11, 13, 0.85)',
              color: 'var(--accent-signal)',
            }}
          >
            <span
              className="beacon-ring h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-signal)' }}
              aria-hidden="true"
            />
            {profile.availability}
          </p>

          <h1
            className="mb-2.5 text-[clamp(2.25rem,5.2vw,3.85rem)] font-bold leading-[1.04] tracking-[-0.03em]"
            style={{ color: 'var(--text-primary)' }}
          >
            {decodedName}
          </h1>

          <p
            className="mb-3 text-base sm:text-lg font-medium leading-snug"
            style={{ color: 'var(--text-primary)' }}
          >
            {profile.role} at RGUKT RK Valley — backend, security &amp; ML systems.
          </p>

          <p
            className="mb-5 max-w-[58ch] text-sm sm:text-[15px] leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {profile.summary}
          </p>

          {/* Live HUD Telemetry Strip */}
          {!compact && (
            <div
              className="mb-4 grid grid-cols-3 gap-px overflow-hidden rounded-[6px] border font-mono-telemetry"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--border-hairline)',
              }}
            >
              <div className="px-3 py-2 sm:px-4" style={{ backgroundColor: 'rgba(17, 19, 24, 0.92)' }}>
                <div className="text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>
                  STATUS
                </div>
                <div className="mt-0.5 text-xs font-medium" style={{ color: 'var(--accent-signal)' }}>
                  ONLINE
                </div>
              </div>
              <div className="px-3 py-2 sm:px-4" style={{ backgroundColor: 'rgba(17, 19, 24, 0.92)' }}>
                <div className="text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>
                  REPOS
                </div>
                <div className="mt-0.5 text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                  {githubUser?.public_repos ?? 35} SYNCED
                </div>
              </div>
              <div className="px-3 py-2 sm:px-4" style={{ backgroundColor: 'rgba(17, 19, 24, 0.92)' }}>
                <div className="text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>
                  CAMPAIGN
                </div>
                <div className="mt-0.5 text-xs font-medium" style={{ color: 'var(--accent-alert)' }}>
                  5 SECTORS
                </div>
              </div>
            </div>
          )}

          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            {onEnterOs ? (
              <button
                type="button"
                onClick={onEnterOs}
                className="cta-glow console-btn font-mono-telemetry inline-flex items-center gap-2 rounded-[4px] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.06em]"
                style={{
                  backgroundColor: 'var(--accent-signal)',
                  color: 'var(--bg-canvas)',
                }}
              >
                <ShieldAlert size={15} aria-hidden="true" />
                Launch Play OS
              </button>
            ) : null}

            <a
              href="#work"
              className="console-btn inline-flex items-center gap-2 rounded-[4px] border px-4 py-2.5 text-sm font-medium"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-primary)',
              }}
            >
              View Selected Work
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>

            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="console-btn inline-flex items-center gap-2 rounded-[4px] border px-4 py-2.5 text-sm font-medium"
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
            {onOpenWeddingCard && (
              <button
                type="button"
                onClick={onOpenWeddingCard}
                className="console-btn font-mono-telemetry inline-flex items-center gap-2 rounded-[4px] border px-3.5 py-2.5 text-xs uppercase tracking-[0.05em]"
                style={{
                  borderColor: '#fbbf24',
                  backgroundColor: 'rgba(251, 191, 36, 0.08)',
                  color: '#fbbf24',
                }}
              >
                <FileText size={14} aria-hidden="true" />
                Royal Card
              </button>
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

        {/* Clean, Crisp, Natural Portrait Frame (no washed-out tint over face) */}
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.06, ease: CONSOLE_EASE }}
          aria-label="Developer profile summary"
          onPointerMove={handleTiltMove}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
          style={{
            transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)',
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--bg-surface)',
            boxShadow: '0 18px 42px -18px rgba(0, 0, 0, 0.85)',
          }}
          className="overflow-hidden rounded-[10px] border"
        >
          <div
            className="relative aspect-[4/4.2] w-full overflow-hidden border-b"
            style={{ borderColor: 'var(--border-hairline)', backgroundColor: '#111318' }}
          >
            <img
              src={profile.photo}
              alt={`${profile.name} portrait`}
              width={290}
              height={304}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-top"
              style={{ filter: 'contrast(1.03) brightness(0.98)' }}
            />
          </div>

          <dl className="divide-y font-mono-telemetry text-[11px]" style={{ borderColor: 'var(--border-hairline)' }}>
            <div className="flex justify-between gap-3 px-4 py-2" style={{ borderColor: 'var(--border-hairline)' }}>
              <dt style={{ color: 'var(--text-muted)' }}>LOCATION</dt>
              <dd className="text-right" style={{ color: 'var(--text-primary)' }}>
                {profile.location.short}
              </dd>
            </div>
            <div className="flex justify-between gap-3 px-4 py-2" style={{ borderColor: 'var(--border-hairline)' }}>
              <dt style={{ color: 'var(--text-muted)' }}>DEGREE</dt>
              <dd className="text-right" style={{ color: 'var(--text-primary)' }}>
                B.Tech CSE · Yr 3
              </dd>
            </div>
            <div className="flex justify-between gap-3 px-4 py-2" style={{ borderColor: 'var(--border-hairline)' }}>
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
