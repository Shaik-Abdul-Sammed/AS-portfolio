import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

/* Lightweight animated cartoon bot shown strictly during initial <1s load */
function LoadingBot() {
  return (
    <svg width="72" height="72" viewBox="0 0 64 64" fill="none" aria-hidden="true" className="animate-bounce" style={{ animationDuration: '1.3s' }}>
      <line x1="32" y1="6" x2="32" y2="16" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="6" r="3.5" fill="#fbbf24" />
      <rect x="6" y="26" width="6" height="14" rx="3" fill="#1e293b" stroke="#22d3ee" strokeWidth="1.5" />
      <rect x="52" y="26" width="6" height="14" rx="3" fill="#1e293b" stroke="#22d3ee" strokeWidth="1.5" />
      <rect x="12" y="16" width="40" height="34" rx="12" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
      <rect x="17" y="23" width="30" height="17" rx="7" fill="#04060a" />
      <circle cx="25" cy="31" r="3.2" fill="#22d3ee" />
      <circle cx="39" cy="31" r="3.2" fill="#22d3ee" />
      <circle cx="26" cy="30" r="1" fill="#ffffff" />
      <circle cx="40" cy="30" r="1" fill="#ffffff" />
      <path d="M25 43 Q32 48 39 43" stroke="#22d3ee" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof document === 'undefined') return 'dark';
    return document.documentElement.getAttribute('data-theme') || 'dark';
  });

  const [loading, setLoading] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem('as-welcome-done');
  });
  const [loadPct, setLoadPct] = useState(12);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!loading) return undefined;
    const p = setInterval(() => {
      setLoadPct((prev) => Math.min(100, prev + 22));
    }, 180);
    const t = setTimeout(() => {
      setLoadPct(100);
      setLoading(false);
      try {
        sessionStorage.setItem('as-welcome-done', '1');
      } catch {
        // Ignore storage errors
      }
    }, 1050);
    return () => {
      clearInterval(p);
      clearTimeout(t);
    };
  }, [loading]);

  const handleToggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('as-theme', next);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen"
        style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {loading && (
          <div
            role="status"
            aria-label="Loading portfolio"
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center gap-4"
            style={{ backgroundColor: 'var(--bg-canvas)' }}
          >
            <LoadingBot />
            <p className="font-mono-telemetry text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--accent-signal)' }}>
              Loading Portfolio · {loadPct}%
            </p>
            <div className="h-1 w-48 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-elevated)' }}>
              <div
                className="h-full w-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #22d3ee, #fbbf24)',
                  animation: 'scan-sweep 950ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
                }}
              />
            </div>
            <button
              type="button"
              onClick={() => setLoading(false)}
              className="font-mono-telemetry text-[10px] uppercase tracking-[0.14em]"
              style={{ color: 'var(--text-muted)' }}
            >
              Skip
            </button>
          </div>
        )}

        <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

        <main id="main-content">
          <Hero />
          <Projects />
          <Experience />
          <Education />
          <Contact />
        </main>

        <Footer />

        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="console-btn font-mono-telemetry fixed right-4 bottom-4 z-40 rounded-[6px] border px-3 py-2 text-[11px] uppercase print:hidden"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--accent-signal)',
            }}
          >
            ↑ Top
          </button>
        )}
      </div>
    </MotionConfig>
  );
}
