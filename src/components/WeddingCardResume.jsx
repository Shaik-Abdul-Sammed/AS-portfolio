import { useEffect, useState } from 'react';
import { X, FileText, Printer, Sparkles, ArrowUpRight, Copy, Check } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

/* Cute Animated Cartoon Presenters (pure SVG, zero external assets) */
function CartoonHost({ accent = '#22d3ee', wave = false, label }) {
  return (
    <svg
      width="56"
      height="68"
      viewBox="0 0 56 68"
      fill="none"
      role="img"
      aria-label={label}
      className={wave ? 'animate-bounce' : ''}
      style={{ animationDuration: '2.4s' }}
    >
      <line x1="28" y1="4" x2="28" y2="12" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      <circle cx="28" cy="4" r="3" fill="#fbbf24" />
      <rect x="11" y="12" width="34" height="28" rx="10" fill="#0f172a" stroke={accent} strokeWidth="2" />
      <rect x="16" y="18" width="24" height="13" rx="5" fill="#04060a" />
      <circle cx="23" cy="24.5" r="2.6" fill={accent} />
      <circle cx="33" cy="24.5" r="2.6" fill={accent} />
      <circle cx="24" cy="23.5" r="0.9" fill="#ffffff" />
      <circle cx="34" cy="23.5" r="0.9" fill="#ffffff" />
      <path d="M23 34 Q28 38 33 34" stroke={accent} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* Body + little waving arm */}
      <rect x="17" y="42" width="22" height="18" rx="6" fill="#111827" stroke={accent} strokeWidth="1.5" />
      <circle cx="28" cy="51" r="3.5" fill="#fbbf24" />
      <path d="M17 48 L7 40" stroke={accent} strokeWidth="3" strokeLinecap="round" />
      <path d="M39 48 L49 42" stroke={accent} strokeWidth="3" strokeLinecap="round" />
      <circle cx="6" cy="39" r="3" fill="#fbbf24" />
      <circle cx="50" cy="41" r="3" fill="#fbbf24" />
    </svg>
  );
}

export default function WeddingCardResume({ open, onClose }) {
  const { profile, featuredProjects, resumeUrl } = portfolioData;
  const [unfolded, setUnfolded] = useState(false);
  const [sealBroken, setSealBroken] = useState(false);
  const [cardTheme, setCardTheme] = useState('gold');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const accent = cardTheme === 'gold' ? '#fbbf24' : '#22d3ee';
  const secondary = cardTheme === 'gold' ? '#22d3ee' : '#f59e0b';

  const handleCopySummary = async () => {
    const text = `${profile.name} — ${profile.role} at RGUKT RK Valley (CGPA 8.0) | Anomaly Detection Trainee @ Zetheta Algorithms | SIH 2025 & 2026 Top 50 | GSSoC 2025 Exceptional Contributor | ${profile.contact.email}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  useEffect(() => {
    if (!open) {
      setUnfolded(false);
      setSealBroken(false);
      return undefined;
    }
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setSealBroken(true);
      setUnfolded(true);
    }
    return undefined;
  }, [open]);

  const breakSeal = () => {
    setSealBroken(true);
    setTimeout(() => setUnfolded(true), 120);
  };

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center overflow-y-auto px-4 py-8"
      style={{ backgroundColor: 'rgba(4, 6, 10, 0.82)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Royal Resume Invitation Card"
      onClick={onClose}
    >
      <div
        className="spatial-chamber relative w-full max-w-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cartoon hosts presenting the card */}
        <div className="mb-3 flex items-end justify-between px-4 sm:px-10">
          <CartoonHost accent="#22d3ee" wave label="NOVA-7 mascot presenting resume card" />
          <div className="font-mono-telemetry flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.12em]" style={{ borderColor: '#fbbf24', color: '#fbbf24', backgroundColor: 'rgba(15, 23, 42, 0.85)' }}>
            <Sparkles size={11} aria-hidden="true" />
            {unfolded ? 'Invitation Opened' : 'Unfolding Resume...'}
          </div>
          <CartoonHost accent="#f59e0b" wave label="CHIP mascot presenting resume card" />
        </div>

        {/* 3D Folding Wedding-Style Resume Card */}
        {!sealBroken ? (
          <div
            className="relative rounded-[12px] border-2 p-10 text-center"
            style={{
              borderColor: accent,
              backgroundColor: '#0b0e14',
              boxShadow: `0 0 40px -10px ${accent}`,
            }}
          >
            <p className="font-mono-telemetry mb-3 text-[10px] uppercase tracking-[0.22em]" style={{ color: accent }}>
              Sealed Engineering Invitation
            </p>
            <h2 className="mb-6 text-xl font-bold" style={{ color: '#f3f4f6' }}>
              {profile.name}
            </h2>
            <button
              type="button"
              onClick={breakSeal}
              className="cta-glow console-btn mx-auto flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 font-mono-telemetry text-[10px] font-bold uppercase tracking-[0.1em]"
              style={{
                borderColor: accent,
                backgroundColor: 'rgba(251,191,36,0.14)',
                color: accent,
              }}
            >
              <Sparkles size={18} className="mb-1" aria-hidden="true" />
              Break Seal
            </button>
          </div>
        ) : (
        <div
          className="relative overflow-hidden rounded-[12px] border-2 p-6 sm:p-8"
          style={{
            borderColor: accent,
            backgroundColor: '#0b0e14',
            backgroundImage:
              'radial-gradient(circle at top, rgba(251,191,36,0.12), transparent 55%), radial-gradient(circle at bottom, rgba(34,211,238,0.10), transparent 55%)',
            transform: unfolded
              ? 'perspective(1200px) rotateX(0deg) scale(1)'
              : 'perspective(1200px) rotateX(-24deg) scale(0.92)',
            opacity: unfolded ? 1 : 0.6,
            transition: 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease',
            boxShadow: `0 0 40px -10px ${accent}`,
          }}
        >
          {/* Ornate inner golden hairline border */}
          <div
            className="pointer-events-none absolute inset-2.5 rounded-[8px] border border-dashed"
            style={{ borderColor: 'rgba(251, 191, 36, 0.45)' }}
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close royal resume card"
            className="absolute top-4 right-4 z-10 rounded-full border p-1.5"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)', backgroundColor: 'rgba(10,11,13,0.75)' }}
          >
            <X size={15} />
          </button>

          <div className="relative z-10 text-center">
            <p className="font-mono-telemetry mb-1.5 text-[10px] uppercase tracking-[0.22em]" style={{ color: '#fbbf24' }}>
              Official Engineering Dossier
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: '#f3f4f6' }}>
              {profile.name}
            </h2>
            <p className="mt-1 text-sm" style={{ color: '#22d3ee' }}>
              {profile.role} · RGUKT RK Valley (CGPA 8.0)
            </p>
            <p className="font-mono-telemetry mt-1 text-[11px]" style={{ color: '#9ca3af' }}>
              {profile.contact.email} · {profile.contact.phone}
            </p>
          </div>

          <div className="relative z-10 my-5 h-[1px] w-full" style={{ background: 'linear-gradient(90deg, transparent, #fbbf24, transparent)' }} />

          <div className="relative z-10 grid gap-5 text-xs sm:grid-cols-2">
            <div>
              <h3 className="font-mono-telemetry mb-2 text-[10px] uppercase tracking-[0.14em]" style={{ color: '#fbbf24' }}>
                Experience
              </h3>
              <ul className="space-y-2" style={{ color: '#e5e7eb' }}>
                {profile.experience.map((exp) => (
                  <li key={exp.company}>
                    <div className="font-semibold">{exp.role}</div>
                    <div style={{ color: '#9ca3af' }}>{exp.company} · {exp.duration}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono-telemetry mb-2 text-[10px] uppercase tracking-[0.14em]" style={{ color: '#fbbf24' }}>
                Featured Work &amp; Honors
              </h3>
              <ul className="space-y-1.5" style={{ color: '#e5e7eb' }}>
                {featuredProjects.map((p) => (
                  <li key={p.slug} className="flex items-center justify-between gap-2">
                    <span className="font-medium">{p.title}</span>
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-telemetry inline-flex items-center gap-0.5 text-[10px] hover:underline"
                        style={{ color: '#22d3ee' }}
                      >
                        Repo <ArrowUpRight size={10} aria-hidden="true" />
                      </a>
                    )}
                  </li>
                ))}
                <li className="pt-1" style={{ color: '#fbbf24' }}>
                  • SIH 2025 &amp; 2026 Internal Top 50
                </li>
                <li style={{ color: '#22d3ee' }}>
                  • GSSoC 2025 Exceptional Contributor
                </li>
              </ul>
            </div>
          </div>

          <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-3">
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="console-btn font-mono-telemetry inline-flex items-center gap-1.5 rounded-[6px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em]"
                style={{ backgroundColor: '#fbbf24', color: '#0a0b0d' }}
              >
                <FileText size={14} aria-hidden="true" />
                Download PDF
              </a>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="console-btn font-mono-telemetry inline-flex items-center gap-1.5 rounded-[6px] border px-4 py-2 text-xs uppercase tracking-[0.06em]"
              style={{ borderColor: secondary, color: secondary, backgroundColor: 'rgba(34,211,238,0.08)' }}
            >
              <Printer size={14} aria-hidden="true" />
              Print Card
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="console-btn font-mono-telemetry inline-flex items-center gap-1.5 rounded-[6px] border px-3.5 py-2 text-xs uppercase tracking-[0.06em]"
              style={{ borderColor: 'var(--border-strong)', color: '#e5e7eb', backgroundColor: 'rgba(15,23,42,0.75)' }}
            >
              {copiedSummary ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
              {copiedSummary ? 'Copied' : 'Copy Summary'}
            </button>
            <button
              type="button"
              onClick={() => setCardTheme((t) => (t === 'gold' ? 'cyan' : 'gold'))}
              className="console-btn font-mono-telemetry rounded-[6px] border px-3 py-2 text-[10px] uppercase tracking-[0.06em]"
              style={{ borderColor: accent, color: accent }}
            >
              {cardTheme === 'gold' ? 'Cyan Theme' : 'Gold Theme'}
            </button>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
