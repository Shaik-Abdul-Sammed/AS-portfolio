import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  FileText,
  Github,
  Linkedin,
  Code2,
  Terminal,
  Copy,
  Check,
  MessageSquare,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { profile, resumeUrl, githubUser } = portfolioData;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleTiltMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 7 });
  };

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
    <section id="top" className="relative py-14 sm:py-20 lg:py-24">
      <div
        className="bg-hairline-grid pointer-events-none absolute inset-0 opacity-[0.3]"
        aria-hidden="true"
        style={{
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.85), transparent 85%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.85), transparent 85%)',
        }}
      />

      <div className="container-console relative z-10 grid gap-10 lg:grid-cols-[1fr_270px] lg:items-center">
        <div className="console-rise max-w-2xl">
          <p
            className="font-mono-telemetry mb-4 inline-flex items-center gap-2 rounded-[4px] border px-2.5 py-1 text-[11px] uppercase tracking-[0.06em]"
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
            className="mb-3 text-[clamp(2.4rem,5.5vw,4.25rem)] font-bold leading-[1.04] tracking-[-0.03em]"
            style={{ color: 'var(--text-primary)' }}
          >
            {profile.name}
          </h1>

          <p
            className="mb-4 text-lg sm:text-xl font-medium leading-snug"
            style={{ color: 'var(--text-primary)' }}
          >
            {profile.role} at RGUKT RK Valley — backend, security &amp; ML systems.
          </p>

          <p
            className="mb-7 max-w-[60ch] text-base leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {profile.summary}
          </p>

          <div className="mb-7 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="console-btn inline-flex items-center gap-2 rounded-[4px] px-4 py-2.5 text-sm font-medium"
              style={{
                backgroundColor: 'var(--accent-signal)',
                color: 'var(--bg-canvas)',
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
                Download Resume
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
              className="font-mono-telemetry inline-flex items-center gap-1.5 text-xs hover:underline"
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
                  className="font-mono-telemetry inline-flex items-center gap-1.5 text-xs hover:underline"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <Icon size={13} aria-hidden="true" />
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>

        {/* Clean, animated portrait card (natural photo, subtle float + 3D tilt) */}
        <motion.aside
          aria-label="Developer profile summary"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          onPointerMove={handleTiltMove}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
          className="portrait-float console-card overflow-hidden rounded-[8px] border"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-surface)',
            transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease',
          }}
        >
          <div className="aspect-[4/4.2] w-full overflow-hidden border-b" style={{ borderColor: 'var(--border-hairline)' }}>
            <img
              src={profile.photo}
              alt={`${profile.name} portrait`}
              width={270}
              height={284}
              loading="eager"
              decoding="async"
              className="portrait-img-anim h-full w-full object-cover object-top"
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
              <dt style={{ color: 'var(--text-muted)' }}>CGPA</dt>
              <dd className="text-right" style={{ color: 'var(--text-primary)' }}>
                {profile.education[0].cgpa} / 10 (B.Tech)
              </dd>
            </div>
            <div className="flex justify-between gap-3 px-4 py-2" style={{ borderColor: 'var(--border-hairline)' }}>
              <dt style={{ color: 'var(--text-muted)' }}>GITHUB</dt>
              <dd className="text-right" style={{ color: 'var(--accent-signal)' }}>
                {githubUser?.public_repos ?? 35} repos
              </dd>
            </div>
          </dl>
        </motion.aside>
      </div>
    </section>
  );
}
