import { Suspense, lazy, useEffect, useState } from 'react';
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
import { playBlip } from './utils/synthAudio';

// Lazy-load each interactive surface in its own Vite chunk
const PipelineInspector = lazy(() => import('./components/PipelineInspector'));
const MissionDeck = lazy(() => import('./components/MissionDeck'));
const CommandPalette = lazy(() => import('./components/CommandPalette'));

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
  const [mode, setMode] = useState('hud');
  const [activeNode, setActiveNode] = useState('identity');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [operatorState, setOperatorState] = useState(loadOperatorState);
  const [theme, setTheme] = useState(() => {
    if (typeof document === 'undefined') return 'dark';
    return document.documentElement.getAttribute('data-theme') || 'dark';
  });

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

  const handleModeChange = (nextMode) => {
    playBlip('tap', operatorState.audioEnabled);
    setMode(nextMode);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavigateSector = (sectorId) => {
    setActiveNode(sectorId);
    setMode('os');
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
      }
      return next;
    });
  };

  // Global keyboard shortcuts: Ctrl+K / "/" opens Command Palette, "H" jumps to Recruiter HUD
  useEffect(() => {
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
        <TelemetryCanvas activeIndex={NODE_INDEX[activeNode] ?? 0} />

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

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
              <Hero onEnterOs={() => handleModeChange('os')} />
              <Projects />
              <ErrorBoundary fallbackMessage="The interactive security game could not load. Check your connection and retry.">
                <Suspense fallback={<SectionFallback label="interactive security game" />}>
                  <PipelineInspector
                    audioEnabled={operatorState.audioEnabled}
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
                  onActiveNodeChange={(id) => setActiveNode(id)}
                  onMissionComplete={handleMissionComplete}
                  onSwitchToHud={() => handleModeChange('hud')}
                />
              </Suspense>
            </ErrorBoundary>
          )}
        </main>

        <Footer />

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
                onResetProgress={handleResetProgress}
                audioEnabled={operatorState.audioEnabled}
              />
            </Suspense>
          </ErrorBoundary>
        )}
      </div>
    </MotionConfig>
  );
}
