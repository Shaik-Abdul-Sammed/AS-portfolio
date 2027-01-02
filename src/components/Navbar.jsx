import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Menu, X, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

function formatIST(date) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

export default function Navbar({ theme = 'dark', onToggleTheme }) {
  const { profile, resumeUrl } = portfolioData;
  const [time, setTime] = useState(() => formatIST(new Date()));
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState('work');

  useEffect(() => {
    const id = setInterval(() => setTime(formatIST(new Date())), 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.href.slice(1))).filter(Boolean);
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-sm"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 90%, transparent)',
        borderColor: 'var(--border-hairline)',
        paddingTop: 'env(safe-area-inset-top, 0px)',
      }}
    >
      <div className="container-console flex h-14 items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight whitespace-nowrap"
          style={{ color: 'var(--text-primary)' }}
        >
          <span
            className="font-mono-telemetry inline-flex h-6 w-6 items-center justify-center rounded-[4px] border text-[11px] font-medium"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--accent-signal)',
              backgroundColor: 'var(--bg-surface)',
            }}
            aria-hidden="true"
          >
            {profile.shortMark}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 font-mono-telemetry text-xs uppercase tracking-[0.06em]"
                style={{ color: isActive ? 'var(--accent-signal)' : 'var(--text-secondary)' }}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-line"
                    className="absolute right-0 bottom-0 left-0 h-[1.5px]"
                    style={{ backgroundColor: 'var(--accent-signal)' }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <span
            className="font-mono-telemetry hidden sm:inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-1 text-[11px]"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-muted)',
            }}
            aria-label={`Current time in India Standard Time: ${time}`}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-signal)' }}
              aria-hidden="true"
            />
            {time} IST
          </span>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
            }}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>

          {resumeUrl && (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-telemetry hidden sm:inline-flex items-center gap-1.5 rounded-[4px] border px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.06em]"
              style={{
                borderColor: 'var(--accent-signal)',
                color: 'var(--accent-signal)',
                backgroundColor: 'var(--accent-signal-tint)',
              }}
            >
              <FileText size={13} aria-hidden="true" />
              Resume
            </a>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex md:hidden h-8 w-8 items-center justify-center rounded-[4px] border"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-primary)',
            }}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="md:hidden border-t"
          style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
        >
          <nav aria-label="Mobile navigation" className="container-console flex flex-col py-3 gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-mono-telemetry py-2 text-xs uppercase tracking-[0.06em]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {link.label}
              </a>
            ))}
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="font-mono-telemetry py-2 text-xs uppercase tracking-[0.06em]"
                style={{ color: 'var(--accent-signal)' }}
              >
                Download Resume (PDF)
              </a>
            )}
          </nav>
        </div>
      )}
      <div
        aria-hidden="true"
        className="h-[2px] w-full origin-left"
        style={{
          backgroundColor: 'var(--accent-signal)',
          transform: `scaleX(${scrollPct})`,
          opacity: scrollPct > 0.01 ? 0.9 : 0,
        }}
      />
    </header>
  );
}
