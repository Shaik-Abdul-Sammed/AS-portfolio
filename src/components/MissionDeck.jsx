import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { ShieldCheck, Terminal, CheckCircle2, ArrowRight, Award, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import {
  ACHIEVEMENTS,
  RANKS,
  buildDebriefPayload,
  getDailySeedKey,
  getNextRankProgress,
  getOperatorRank,
  isClearanceVerified,
} from '../utils/operatorState';
import { playBlip } from '../utils/synthAudio';
import { getBrowserQualityTier } from '../utils/qualityTier';
import Hero from './Hero';
import Projects from './Projects';
import Experience from './Experience';
import Contact from './Contact';

const PipelineInspector = lazy(() => import('./PipelineInspector'));
const CrimeNexusMission = lazy(() => import('./missions/CrimeNexusMission'));
const SchemeSetuMission = lazy(() => import('./missions/SchemeSetuMission'));

const DECK_NODES = [
  { id: 'identity', code: '01', label: 'Identity', sub: 'Dossier Hub' },
  { id: 'gatekeeper', code: '02', label: 'Gatekeeper', sub: 'CI/CD Triage' },
  { id: 'crimenexus', code: '03', label: 'CRIMENEXUS', sub: 'Link Analysis' },
  { id: 'schemesetu', code: '04', label: 'SchemeSetu', sub: 'Voice Router' },
  { id: 'archive', code: '05', label: 'Archive Vault', sub: 'Proof Ledger' },
];

const BOOT_LINES = [
  'SYSTEM OS // ZERO-TRUST MAINFRAME v2.0',
  'SYNCING PUBLIC GITHUB TELEMETRY...',
  'VERIFYING OPERATOR CLEARANCE & REPO SIGNATURES...',
  'READY. ENTERING SECTOR MAP.',
];

function MissionLoader({ label }) {
  return (
    <div
      className="rounded-[8px] border p-8 font-mono-telemetry text-xs"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: 'var(--bg-canvas)',
        color: 'var(--text-muted)',
      }}
    >
      Initializing {label}...
    </div>
  );
}

export default function MissionDeck({
  operatorState,
  activeNode,
  onActiveNodeChange,
  onMissionComplete,
  onFxEvent,
  onSwitchToHud,
}) {
  const [booting, setBooting] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  });
  const [bootLine, setBootLine] = useState(1);
  const [shareStatus, setShareStatus] = useState('');
  const qualityTier = useMemo(() => getBrowserQualityTier(), []);

  const handleShareDebrief = async () => {
    const text = buildDebriefPayload(operatorState, portfolioData.profile.name);
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'SYSTEM OS // Operation Debrief',
          text,
        });
        setShareStatus('Shared debrief.');
        return;
      }
      await navigator.clipboard.writeText(text);
      setShareStatus('Copied debrief summary to clipboard.');
    } catch {
      setShareStatus('Press Ctrl+C to copy your summary.');
    } finally {
      setTimeout(() => setShareStatus(''), 2500);
    }
  };

  const { profile, resumeUrl } = portfolioData;
  const rank = getOperatorRank(operatorState.totalScore);
  const rankProgress = getNextRankProgress(operatorState.totalScore);
  const verified = isClearanceVerified(operatorState.completedMissions);
  const completedSet = new Set(operatorState.completedMissions);
  const completionPct = Math.round((completedSet.size / 3) * 100);
  const dailyKey = getDailySeedKey();
  const dailyBest = operatorState.dailyBest?.[dailyKey] ?? 0;

  useEffect(() => {
    if (!booting) return undefined;
    const stepTimer = setInterval(() => {
      setBootLine((prev) => {
        if (prev >= BOOT_LINES.length) {
          clearInterval(stepTimer);
          setBooting(false);
          return prev;
        }
        return prev + 1;
      });
    }, 360);
    return () => clearInterval(stepTimer);
  }, [booting]);

  const selectNode = (id, idx) => {
    playBlip('tap', operatorState.audioEnabled);
    if (onActiveNodeChange) onActiveNodeChange(id, idx);
  };

  if (booting) {
    return (
      <div className="container-console relative z-10 py-20 sm:py-28">
        <div
          className="mx-auto max-w-xl rounded-[8px] border p-6 sm:p-8"
          style={{
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--bg-surface)',
          }}
          role="status"
          aria-live="polite"
        >
          <div className="mb-4 flex items-center justify-between gap-4">
            <svg width="46" height="46" viewBox="0 0 64 64" fill="none" aria-hidden="true" className="animate-bounce" style={{ animationDuration: '1.8s' }}>
              <line x1="32" y1="6" x2="32" y2="16" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="32" cy="6" r="3.5" fill="#fbbf24" />
              <rect x="12" y="16" width="40" height="34" rx="12" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
              <rect x="17" y="23" width="30" height="17" rx="7" fill="#04060a" />
              <circle cx="25" cy="31" r="3.2" fill="#22d3ee" />
              <circle cx="39" cy="31" r="3.2" fill="#22d3ee" />
              <path d="M26 43 Q32 47 38 43" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
            <p className="font-mono-telemetry text-[11px] uppercase tracking-[0.08em]" style={{ color: 'var(--accent-signal)' }}>
              Initializing Operator Clearance
            </p>
            <svg width="46" height="46" viewBox="0 0 64 64" fill="none" aria-hidden="true" className="animate-bounce" style={{ animationDuration: '2.1s' }}>
              <line x1="32" y1="6" x2="32" y2="16" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="32" cy="6" r="3.5" fill="#22d3ee" />
              <rect x="12" y="16" width="40" height="34" rx="12" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
              <rect x="17" y="23" width="30" height="17" rx="7" fill="#04060a" />
              <circle cx="25" cy="31" r="3.2" fill="#f59e0b" />
              <circle cx="39" cy="31" r="3.2" fill="#f59e0b" />
              <path d="M26 43 Q32 47 38 43" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
          </div>
          <div className="font-mono-telemetry space-y-2 text-xs leading-relaxed">
            {BOOT_LINES.slice(0, bootLine).map((line) => (
              <div key={line} style={{ color: line.startsWith('READY') ? 'var(--accent-signal)' : 'var(--text-secondary)' }}>
                &gt; {line}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setBooting(false)}
            className="font-mono-telemetry mt-6 rounded-[4px] border px-3 py-1.5 text-[11px] uppercase tracking-[0.06em]"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
              backgroundColor: 'var(--bg-canvas)',
            }}
          >
            Skip Boot Sequence
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-console relative z-10 py-8 sm:py-12">
      {/* OS Command Bar */}
      <div
        className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[8px] border px-4 py-3 sm:px-5"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="flex flex-wrap items-center gap-3 font-mono-telemetry text-[11px]">
          <span
            className="inline-flex items-center gap-1.5 font-medium"
            style={{ color: 'var(--accent-signal)' }}
          >
            <Terminal size={14} aria-hidden="true" />
            ZERO-TRUST MAINFRAME
          </span>
          <span style={{ color: 'var(--text-muted)' }}>|</span>
          <span style={{ color: 'var(--text-primary)' }}>
            {rank.code} · {rank.label}
          </span>
          <span style={{ color: 'var(--text-muted)' }}>|</span>
          <span style={{ color: 'var(--text-secondary)' }}>
            XP <strong style={{ color: 'var(--text-primary)' }}>{operatorState.totalScore}</strong>
          </span>
          <span style={{ color: 'var(--text-muted)' }}>|</span>
          <span style={{ color: 'var(--text-secondary)' }}>
            {completionPct}% cleared
          </span>
          <span
            className="rounded-[3px] border px-1.5 py-0.5 text-[10px]"
            style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
          >
            TIER: {qualityTier}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono-telemetry text-[11px]">
          {dailyBest > 0 && (
            <span
              className="rounded-[4px] border px-2 py-0.5 text-[10px]"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-secondary)',
              }}
            >
              Daily Best: {dailyBest}
            </span>
          )}
          {verified ? (
            <span
              className="inline-flex items-center gap-1.5 rounded-[4px] border px-2.5 py-1 uppercase tracking-[0.06em]"
              style={{
                borderColor: 'var(--accent-signal)',
                backgroundColor: 'var(--accent-signal-tint)',
                color: 'var(--accent-signal)',
              }}
            >
              <ShieldCheck size={13} aria-hidden="true" />
              Verified Operator Clearance
            </span>
          ) : (
            <span style={{ color: 'var(--text-muted)' }}>
              Press / or Ctrl+K for Terminal
            </span>
          )}
        </div>
      </div>

      {/* XP Progress Rail toward next Rank */}
      <div className="mb-6 rounded-[6px] border px-4 py-2.5" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}>
        <div className="font-mono-telemetry mb-1.5 flex items-center justify-between text-[10px] uppercase tracking-[0.06em]">
          <span style={{ color: 'var(--text-secondary)' }}>
            {rank.code} · {rank.label}
          </span>
          <span style={{ color: 'var(--accent-signal)' }}>
            {rankProgress.next ? `Next: ${rankProgress.next.code} (${rankProgress.next.minScore} XP)` : 'MAX CLEARANCE'} · {rankProgress.pct}%
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-elevated)' }}>
          <div
            className="h-full rounded-full"
            style={{
              width: `${rankProgress.pct}%`,
              backgroundColor: 'var(--accent-signal)',
              transition: 'width 420ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        </div>
      </div>

      {/* 5-Sector Interactive Spatial Chamber */}
      <div
        role="tablist"
        aria-label="Mainframe campaign sectors"
        className="spatial-chamber mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5"
      >
        {DECK_NODES.map((node, idx) => {
          const active = activeNode === node.id;
          const isCleared = completedSet.has(node.id);
          return (
            <button
              key={node.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectNode(node.id, idx)}
              className="spatial-slab console-card console-btn rounded-[6px] border p-3.5 text-left transition-colors"
              style={{
                borderColor: active ? 'var(--accent-signal)' : 'var(--border-hairline)',
                backgroundColor: active ? 'var(--accent-signal-tint)' : 'var(--bg-surface)',
              }}
            >
              <div className="font-mono-telemetry mb-1 flex items-center justify-between text-[10px]">
                <span style={{ color: active ? 'var(--accent-signal)' : 'var(--text-muted)' }}>
                  SECTOR {node.code}
                </span>
                {isCleared && (
                  <CheckCircle2 size={12} style={{ color: 'var(--accent-signal)' }} aria-hidden="true" />
                )}
              </div>
              <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                {node.label}
              </div>
              <div className="font-mono-telemetry text-[10px]" style={{ color: 'var(--text-muted)' }}>
                {node.sub}
              </div>
            </button>
          );
        })}
      </div>

      {/* Final Debrief — Unlocked after all 3 interactive sectors are cleared */}
      {verified && (
        <div
          className="mb-6 rounded-[8px] border p-5 sm:p-6"
          style={{
            borderColor: 'var(--accent-signal)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <p className="font-mono-telemetry mb-1 text-[11px] uppercase tracking-[0.08em]" style={{ color: 'var(--accent-signal)' }}>
            Final Debrief · Verified Operator Clearance ({rank.code} · {rank.label})
          </p>
          <h3 className="mb-2 text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
            Why Hire {profile.name}
          </h3>
          <p className="mb-4 max-w-[70ch] text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            3rd-year B.Tech CSE at RGUKT RK Valley (CGPA 8.0), Anomaly Detection Project Trainee at
            Zetheta Algorithms, SIH 2025 &amp; 2026 Top 50, and GSSoC 2025 Exceptional Contributor.
            Ships auditable Python/TypeScript/React security and systems projects backed by live repos.
          </p>
          <div className="flex flex-wrap gap-2 font-mono-telemetry text-[11px]">
            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[4px] px-3 py-1.5 uppercase"
                style={{ backgroundColor: 'var(--accent-signal)', color: 'var(--bg-canvas)' }}
              >
                Download Resume
              </a>
            )}
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[4px] border px-3 py-1.5 uppercase"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            >
              GitHub
            </a>
            <a
              href={profile.contact.emailHref}
              className="rounded-[4px] border px-3 py-1.5 uppercase"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
            >
              Email
            </a>
            <button
              type="button"
              onClick={handleShareDebrief}
              className="rounded-[4px] border px-3 py-1.5 uppercase"
              style={{ borderColor: 'var(--accent-signal)', color: 'var(--accent-signal)' }}
            >
              Share Debrief
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-[4px] border px-3 py-1.5 uppercase"
              style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
            >
              Print Summary
            </button>
          </div>
          {shareStatus && (
            <p role="status" className="font-mono-telemetry mt-2 text-[11px]" style={{ color: 'var(--accent-signal)' }}>
              {shareStatus}
            </p>
          )}
        </div>
      )}

      {/* Active Sector Panel */}
      <div
        className="overflow-hidden rounded-[8px] border p-4 sm:p-6"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        {activeNode === 'identity' && (
          <div>
            <Hero compact />
            <div
              className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="font-mono-telemetry flex flex-wrap gap-2 text-[10px]">
                {RANKS.map((r) => {
                  const active = r.code === rank.code;
                  return (
                    <span
                      key={r.code}
                      className="rounded-[3px] border px-2 py-0.5"
                      style={{
                        borderColor: active ? 'var(--accent-signal)' : 'var(--border-hairline)',
                        color: active ? 'var(--accent-signal)' : 'var(--text-muted)',
                      }}
                    >
                      {r.code} {r.label}
                    </span>
                  );
                })}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => selectNode('gatekeeper', 1)}
                  className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-[4px] px-3.5 py-2 text-xs font-medium uppercase"
                  style={{ backgroundColor: 'var(--accent-signal)', color: 'var(--bg-canvas)' }}
                >
                  Enter Sector 02
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onSwitchToHud}
                  className="font-mono-telemetry rounded-[4px] border px-3.5 py-2 text-xs uppercase"
                  style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }}
                >
                  Recruiter HUD [H]
                </button>
              </div>
            </div>
          </div>
        )}

        {activeNode === 'gatekeeper' && (
          <Suspense fallback={<MissionLoader label="Sector 02 · Gatekeeper" />}>
            <PipelineInspector
              embedded
              audioEnabled={operatorState.audioEnabled}
              onFxEvent={onFxEvent}
              onComplete={(pts, meta) => onMissionComplete('gatekeeper', pts, meta)}
            />
          </Suspense>
        )}

        {activeNode === 'crimenexus' && (
          <Suspense fallback={<MissionLoader label="Sector 03 · CRIMENEXUS" />}>
            <CrimeNexusMission
              audioEnabled={operatorState.audioEnabled}
              onComplete={(pts) => onMissionComplete('crimenexus', pts)}
            />
          </Suspense>
        )}

        {activeNode === 'schemesetu' && (
          <Suspense fallback={<MissionLoader label="Sector 04 · SchemeSetu" />}>
            <SchemeSetuMission
              audioEnabled={operatorState.audioEnabled}
              onComplete={(pts) => onMissionComplete('schemesetu', pts)}
            />
          </Suspense>
        )}

        {activeNode === 'archive' && (
          <div className="space-y-2">
            <Projects />
            <Experience />
            <Contact />
          </div>
        )}
      </div>

      {/* Achievements + Personal Best Leaderboard */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div
          className="rounded-[8px] border p-5"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <h3 className="font-mono-telemetry mb-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.08em]" style={{ color: 'var(--text-muted)' }}>
            <Award size={13} aria-hidden="true" />
            Achievements ({operatorState.achievements?.length || 0}/{ACHIEVEMENTS.length})
          </h3>
          <ul className="grid gap-2 sm:grid-cols-2">
            {ACHIEVEMENTS.map((ach) => {
              const unlocked = operatorState.achievements?.includes(ach.id);
              return (
                <li
                  key={ach.id}
                  className="rounded-[4px] border p-3 text-xs"
                  style={{
                    borderColor: unlocked ? 'var(--accent-signal)' : 'var(--border-hairline)',
                    backgroundColor: unlocked ? 'var(--accent-signal-tint)' : 'var(--bg-canvas)',
                  }}
                >
                  <div className="font-semibold" style={{ color: unlocked ? 'var(--accent-signal)' : 'var(--text-secondary)' }}>
                    {ach.label}
                  </div>
                  <div className="mt-0.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {ach.detail}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div
          className="rounded-[8px] border p-5"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <h3 className="font-mono-telemetry mb-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.08em]" style={{ color: 'var(--text-muted)' }}>
            <Trophy size={13} aria-hidden="true" />
            Local Personal Best Runs
          </h3>
          {operatorState.leaderboard?.length > 0 ? (
            <ol className="divide-y font-mono-telemetry text-[11px]" style={{ borderColor: 'var(--border-hairline)' }}>
              {operatorState.leaderboard.map((row, idx) => (
                <li
                  key={`${row.mission}-${row.date}-${idx}`}
                  className="flex items-center justify-between py-2"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <span style={{ color: 'var(--text-secondary)' }}>
                    #{idx + 1} · {row.mission} ({row.mode})
                  </span>
                  <span style={{ color: 'var(--accent-signal)' }}>
                    {row.score} pts · {row.rank}
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="font-mono-telemetry text-xs" style={{ color: 'var(--text-muted)' }}>
              No completed runs yet. Clear any sector to log your first score locally.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
