import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import TelemetryCanvas from './components/TelemetryCanvas';
import ErrorBoundary from './components/ErrorBoundary';
import {
  getOperatorRank,
  loadOperatorState,
  recordMissionResult,
  resetOperatorState,
  saveOperatorState,
} from './utils/operatorState';
import { getBrowserQualityTier, getCinematicTier } from './utils/qualityTier';
import { playBlip } from './utils/synthAudio';

// Heavy Three.js 3D VFX world + interactive sectors lazy-loaded in separate chunks
const CinematicWorld3D = lazy(() => import('./components/three/CinematicWorld3D'));
const PipelineInspector = lazy(() => import('./components/PipelineInspector'));
const MissionDeck = lazy(() => import('./components/MissionDeck'));
const CommandPalette = lazy(() => import('./components/CommandPalette'));
const VoiceAssistant = lazy(() => import('./components/VoiceAssistant'));
const WeddingCardResume = lazy(() => import('./components/WeddingCardResume'));

const NODE_INDEX = {
  identity: 0,
  gatekeeper: 1,
  crimenexus: 2,
  schemesetu: 3,
  archive: 4,
};

function SectionFallback({ label }) {
  return (
    <section className="section-rule py-16 sm:py-24">
      <div className="container-console">
        <div
          className="rounded-[8px] border p-8 font-mono-telemetry text-xs"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--text-muted)',
          }}
        >
          Loading {label}...
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [mode, setMode] = useState(() => {
    if (typeof window === 'undefined') return 'hud';
    const param = new URLSearchParams(window.location.search).get('mode');
    return param === 'os' ? 'os' : 'hud';
  });
  const [activeNode, setActiveNode] = useState('identity');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [weddingCardOpen, setWeddingCardOpen] = useState(false);
  const [bootLoading, setBootLoading] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem('as-intro-seen');
  });

  useEffect(() => {
    if (!bootLoading) return undefined;
    const t = setTimeout(() => {
      setBootLoading(false);
      try {
        sessionStorage.setItem('as-intro-seen', '1');
      } catch {
        // Ignore storage errors
      }
    }, 950);
    return () => clearTimeout(t);
  }, [bootLoading]);
  const [fxEvent, setFxEvent] = useState(null);
  const [operatorState, setOperatorState] = useState(loadOperatorState);
  const [toastMsg, setToastMsg] = useState('');
  const [theme, setTheme] = useState(() => {
    if (typeof document === 'undefined') return 'dark';
    return document.documentElement.getAttribute('data-theme') || 'dark';
  });

  const cinematicTier = useMemo(() => getCinematicTier(getBrowserQualityTier()), []);
  const activeSector = mode === 'os' ? activeNode : 'identity';

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg((prev) => (prev === msg ? '' : prev)), 3200);
  };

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

  const handleUnlockOverclock = () => {
    setOperatorState((prev) => {
      if (prev.achievements?.includes('overclocked')) return prev;
      const next = {
        ...prev,
        achievements: [...(prev.achievements || []), 'overclocked'],
      };
      saveOperatorState(next);
      return next;
    });
    playBlip('rankup', operatorState.audioEnabled);
    showToast('OVERCLOCKED OPERATOR UNLOCKED');
  };

  const handleModeChange = (nextMode) => {
    playBlip(nextMode === 'os' ? 'portal' : 'tap', operatorState.audioEnabled);
    setMode(nextMode);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavigateSector = (sectorId) => {
    setActiveNode(sectorId);
    setMode('os');
    playBlip('portal', operatorState.audioEnabled);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleAudio = () => {
    const nextAudio = !operatorState.audioEnabled;
    const nextState = { ...operatorState, audioEnabled: nextAudio };
    setOperatorState(nextState);
    saveOperatorState(nextState);
    if (nextAudio) {
      playBlip('success', true);
    }
  };

  const handleResetProgress = () => {
    const fresh = resetOperatorState(operatorState.audioEnabled);
    setOperatorState(fresh);
  };

  const handleMissionComplete = (missionId, score, meta = {}) => {
    setOperatorState((prev) => {
      const prevRank = getOperatorRank(prev.totalScore).code;
      const next = recordMissionResult(prev, missionId, score, meta);
      const nextRank = getOperatorRank(next.totalScore).code;
      saveOperatorState(next);
      if (nextRank !== prevRank) {
        playBlip('rankup', prev.audioEnabled);
        showToast(`Rank Up: ${nextRank} ${getOperatorRank(next.totalScore).label}`);
      } else {
        showToast(`Sector Cleared: ${missionId.toUpperCase()} (${score} pts)`);
      }
      return next;
    });
  };

  // Global keyboard shortcuts: Ctrl+K / "/", "H" for Recruiter HUD, and Konami code
  useEffect(() => {
    const konami = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
    let buffer = [];

    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      const isTyping =
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        Boolean(e.target?.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        return;
      }
      if (e.key === 'Escape' && paletteOpen) {
        e.preventDefault();
        setPaletteOpen(false);
        return;
      }
      if (isTyping || paletteOpen) return;

      buffer.push(e.key.toLowerCase());
      if (buffer.length > konami.length) buffer.shift();
      if (buffer.length === konami.length && konami.every((k, i) => k === buffer[i])) {
        buffer = [];
        handleUnlockOverclock();
        return;
      }

      if (e.key === '/') {
        e.preventDefault();
        setPaletteOpen(true);
        return;
      }
      if (e.key.toLowerCase() === 'h') {
        e.preventDefault();
        handleModeChange('hud');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative min-h-screen"
        style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
      >
        {/* Real-time Three.js 3D VFX World (with automatic fallback to Canvas2D in LITE mode / error) */}
        {cinematicTier === 'LITE' || theme === 'light' ? (
          <TelemetryCanvas activeIndex={NODE_INDEX[activeNode] ?? 0} />
        ) : (
          <ErrorBoundary fallback={<TelemetryCanvas activeIndex={NODE_INDEX[activeNode] ?? 0} />}>
            <Suspense fallback={<TelemetryCanvas activeIndex={NODE_INDEX[activeNode] ?? 0} />}>
              <CinematicWorld3D
                sector={activeSector}
                tier={cinematicTier}
                fxEvent={fxEvent}
              />
            </Suspense>
          </ErrorBoundary>
        )}

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {bootLoading && (
          <div
            role="status"
            aria-label="Loading portfolio"
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center gap-4"
            style={{ backgroundColor: '#04060a' }}
          >
            <div className="font-mono-telemetry flex items-center gap-2 text-xs uppercase tracking-[0.2em]" style={{ color: '#22d3ee' }}>
              <span className="beacon-ring h-2 w-2 rounded-full" style={{ backgroundColor: '#22d3ee' }} aria-hidden="true" />
              Loading Portfolio
            </div>
            <div className="h-1 w-48 overflow-hidden rounded-full" style={{ backgroundColor: '#1e293b' }}>
              <div
                className="h-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #22d3ee, #fbbf24)',
                  animation: 'scan-sweep 900ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
                  width: '100%',
                }}
              />
            </div>
            <button
              type="button"
              onClick={() => setBootLoading(false)}
              className="font-mono-telemetry text-[10px] uppercase tracking-[0.14em]"
              style={{ color: '#6b7280' }}
            >
              Skip
            </button>
          </div>
        )}

        <Navbar
          mode={mode}
          onModeChange={handleModeChange}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          audioEnabled={operatorState.audioEnabled}
          onToggleAudio={handleToggleAudio}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main id="main-content" className="relative z-10">
          {mode === 'hud' ? (
            <>
              <Hero
                onEnterOs={() => handleModeChange('os')}
                onOpenWeddingCard={() => setWeddingCardOpen(true)}
              />
              <Projects />
              <ErrorBoundary fallbackMessage="The interactive security game could not load. Check your connection and retry.">
                <Suspense fallback={<SectionFallback label="interactive security game" />}>
                  <PipelineInspector
                    audioEnabled={operatorState.audioEnabled}
                    onFxEvent={setFxEvent}
                    onComplete={(pts, meta) => handleMissionComplete('gatekeeper', pts, meta)}
                  />
                </Suspense>
              </ErrorBoundary>
              <Experience />
              <Contact />
            </>
          ) : (
            <ErrorBoundary fallbackMessage="SYSTEM OS command deck could not load. Switch to Recruiter HUD or retry.">
              <Suspense fallback={<SectionFallback label="SYSTEM OS command deck" />}>
                <MissionDeck
                  operatorState={operatorState}
                  activeNode={activeNode}
                  onActiveNodeChange={(id) => {
                    setActiveNode(id);
                    playBlip('portal', operatorState.audioEnabled);
                  }}
                  onFxEvent={setFxEvent}
                  onMissionComplete={handleMissionComplete}
                  onSwitchToHud={() => handleModeChange('hud')}
                />
              </Suspense>
            </ErrorBoundary>
          )}
        </main>

        <Footer />

        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <VoiceAssistant onNavigateOs={() => handleModeChange('os')} />
          </Suspense>
        </ErrorBoundary>

        {weddingCardOpen && (
          <ErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <WeddingCardResume
                open={weddingCardOpen}
                onClose={() => setWeddingCardOpen(false)}
              />
            </Suspense>
          </ErrorBoundary>
        )}

        {paletteOpen && (
          <ErrorBoundary fallbackMessage="Command palette failed to open.">
            <Suspense fallback={null}>
              <CommandPalette
                open={paletteOpen}
                onClose={() => setPaletteOpen(false)}
                onNavigateSector={handleNavigateSector}
                onOpenHud={() => handleModeChange('hud')}
                onToggleAudio={handleToggleAudio}
                onToggleTheme={handleToggleTheme}
                onUnlockOverclock={handleUnlockOverclock}
                onResetProgress={handleResetProgress}
                audioEnabled={operatorState.audioEnabled}
              />
            </Suspense>
          </ErrorBoundary>
        )}

        {toastMsg && (
          <div
            role="status"
            aria-live="polite"
            className="toast-banner font-mono-telemetry fixed right-4 bottom-4 z-[90] rounded-[6px] border px-4 py-2.5 text-xs uppercase tracking-[0.06em]"
            style={{
              borderColor: 'var(--accent-signal)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--accent-signal)',
            }}
          >
            {toastMsg}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
