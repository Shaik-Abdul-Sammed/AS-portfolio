import { useEffect, useState } from 'react';
import { Moon, Sun, Menu, X, FileText, Volume2, VolumeX, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Pipeline', href: '#pipeline' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

function formatIST(date) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
}

export default function Navbar({
  mode = 'hud',
  onModeChange,
  theme = 'dark',
  onToggleTheme,
  audioEnabled = false,
  onToggleAudio,
  onOpenPalette,
}) {
  const { profile, resumeUrl } = portfolioData;
  const [time, setTime] = useState(() => formatIST(new Date()));
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setTime(formatIST(new Date())), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const toggleTheme = () => {
    if (onToggleTheme) onToggleTheme();
  };

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-sm"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 88%, transparent)',
        borderColor: 'var(--border-hairline)',
        paddingTop: 'env(safe-area-inset-top, 0px)',
      }}
    >
      <div className="container-console flex h-14 items-center justify-between gap-3">
        <a
          href="#top"
          onClick={() => onModeChange && mode !== 'hud' && onModeChange('hud')}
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
          <span className="hidden lg:inline">{profile.name}</span>
        </a>

        {/* Mode Switcher: RECRUITER HUD <-> PLAY OS */}
        {onModeChange && (
          <div
            className="inline-flex items-center rounded-[4px] border p-0.5 font-mono-telemetry text-[10px] uppercase tracking-[0.06em]"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
            }}
            role="group"
            aria-label="Portfolio mode toggle"
          >
            <button
              type="button"
              onClick={() => onModeChange('hud')}
              aria-pressed={mode === 'hud'}
              className="rounded-[3px] px-2.5 py-1 transition-colors"
              style={{
                backgroundColor: mode === 'hud' ? 'var(--accent-signal-tint)' : 'transparent',
                color: mode === 'hud' ? 'var(--accent-signal)' : 'var(--text-secondary)',
              }}
            >
              Recruiter HUD
            </button>
            <button
              type="button"
              onClick={() => onModeChange('os')}
              aria-pressed={mode === 'os'}
              className="inline-flex items-center gap-1 rounded-[3px] px-2.5 py-1 transition-colors"
              style={{
                backgroundColor: mode === 'os' ? 'var(--accent-signal-tint)' : 'transparent',
                color: mode === 'os' ? 'var(--accent-signal)' : 'var(--text-secondary)',
              }}
            >
              <Terminal size={11} aria-hidden="true" />
              Play OS
            </button>
          </div>
        )}

        {mode === 'hud' && (
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-underline font-mono-telemetry text-[11px] uppercase tracking-[0.06em]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          <div
            className="font-mono-telemetry hidden md:flex items-center gap-1.5 rounded-[4px] border px-2 py-1 text-[11px]"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
            }}
            aria-label={`Current time in India Standard Time: ${time}`}
          >
            <span
              className="beacon-ring h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-signal)' }}
              aria-hidden="true"
            />
            <span>{time}</span>
            <span style={{ color: 'var(--text-muted)' }}>IST</span>
          </div>

          {onOpenPalette && (
            <button
              type="button"
              onClick={onOpenPalette}
              className="font-mono-telemetry hidden sm:inline-flex h-8 items-center gap-1 rounded-[4px] border px-2 text-[10px]"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-muted)',
              }}
              aria-label="Open command palette"
              title="Command palette (/ or Ctrl+K)"
            >
              ⌘K
            </button>
          )}

          {onToggleAudio && (
            <button
              type="button"
              onClick={onToggleAudio}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border"
              style={{
                borderColor: audioEnabled ? 'var(--accent-signal)' : 'var(--border-hairline)',
                backgroundColor: audioEnabled ? 'var(--accent-signal-tint)' : 'var(--bg-surface)',
                color: audioEnabled ? 'var(--accent-signal)' : 'var(--text-secondary)',
              }}
              aria-label={audioEnabled ? 'Mute synth feedback audio' : 'Enable synth feedback audio'}
              title={audioEnabled ? 'Audio ON' : 'Audio OFF'}
            >
              {audioEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            </button>
          )}

          <button
            type="button"
            onClick={toggleTheme}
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
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <nav aria-label="Mobile navigation" className="container-console flex flex-col py-3 gap-1">
            {mode === 'hud' &&
              NAV_LINKS.map((link) => (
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
      {/* Hairline scroll progress rail */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full origin-left"
        style={{
          backgroundColor: 'var(--accent-signal)',
          transform: `scaleX(${scrollPct})`,
          opacity: scrollPct > 0.01 ? 0.85 : 0,
        }}
      />
    </header>
  );
}
