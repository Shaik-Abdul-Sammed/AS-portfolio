import { useEffect, useRef, useState } from 'react';
import { Terminal, X, ArrowUpRight, Volume2, RotateCcw, Home } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { playBlip } from '../utils/synthAudio';

const QUICK_ACTIONS = [
  { id: 'hud', label: 'Switch to Recruiter HUD [H]', group: 'Navigation' },
  { id: 'sector:identity', label: 'Sector 01 · Identity Dossier', group: 'Sectors' },
  { id: 'sector:gatekeeper', label: 'Sector 02 · Gatekeeper CI/CD Triage', group: 'Sectors' },
  { id: 'sector:crimenexus', label: 'Sector 03 · CRIMENEXUS Link Analysis', group: 'Sectors' },
  { id: 'sector:schemesetu', label: 'Sector 04 · SchemeSetu Voice Router', group: 'Sectors' },
  { id: 'sector:archive', label: 'Sector 05 · Archive Vault', group: 'Sectors' },
  { id: 'audio', label: 'Toggle Synth Audio', group: 'System' },
  { id: 'reset', label: 'Reset Campaign Progress', group: 'System' },
];

export default function CommandPalette({
  open,
  onClose,
  onNavigateSector,
  onOpenHud,
  onToggleAudio,
  onToggleTheme,
  onUnlockOverclock,
  onResetProgress,
  audioEnabled = false,
}) {
  const { profile, resumeUrl, githubUser } = portfolioData;
  const [query, setQuery] = useState('');
  const [output, setOutput] = useState([
    'SYSTEM OS v1.0 // Type "help" for terminal commands, or select an action.',
  ]);
  const inputRef = useRef(null);
  const dialogRef = useRef(null);
  const prevFocusRef = useRef(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return undefined;
    }
    prevFocusRef.current = document.activeElement;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 10);

    const onKeyDown = (e) => {
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      if (prevFocusRef.current && typeof prevFocusRef.current.focus === 'function') {
        prevFocusRef.current.focus();
      }
    };
  }, [open]);

  if (!open) return null;

  const pushLog = (line) => setOutput((prev) => [...prev.slice(-4), line]);

  const executeAction = (actionId) => {
    playBlip('tap', audioEnabled);
    if (actionId === 'hud') {
      onOpenHud();
      onClose();
      return;
    }
    if (actionId.startsWith('sector:')) {
      const sector = actionId.split(':')[1];
      onNavigateSector(sector);
      onClose();
      return;
    }
    if (actionId === 'audio') {
      onToggleAudio();
      pushLog(`Audio ${!audioEnabled ? 'ENABLED' : 'MUTED'}.`);
      return;
    }
    if (actionId === 'reset') {
      onResetProgress();
      pushLog('Campaign progress reset to L1 Intern Analyst.');
    }
  };

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    const cmd = query.trim().toLowerCase();
    if (!cmd) return;
    setQuery('');

    if (cmd === 'help') {
      pushLog('Commands: help | scan | sector 1..5 | deploy | contact | hud | audio | theme | overclock | reset');
      return;
    }
    if (cmd === 'overclock' && onUnlockOverclock) {
      onUnlockOverclock();
      pushLog('OVERCLOCK PROTOCOL ACTIVE: Secret Operator badge unlocked.');
      return;
    }
    if (cmd === 'theme' && onToggleTheme) {
      onToggleTheme();
      pushLog('Toggled dark/light theme.');
      return;
    }
    if (cmd === 'scan') {
      playBlip('scan', audioEnabled);
      pushLog(
        `SCAN OK: ${githubUser?.public_repos ?? 35} public repos synced · Resume ${resumeUrl ? 'ACTIVE' : 'ABSENT'} · Zero dead links.`
      );
      return;
    }
    if (cmd === 'deploy') {
      playBlip('success', audioEnabled);
      pushLog('DEPLOY: GitHub Pages workflow armed (base: /AS-portfolio/, daily 06:00 IST sync).');
      return;
    }
    if (cmd === 'contact') {
      pushLog(`CONTACT: ${profile.contact.email} · ${profile.contact.phone}`);
      return;
    }
    if (cmd === 'hud') {
      executeAction('hud');
      return;
    }
    if (cmd === 'audio') {
      executeAction('audio');
      return;
    }
    if (cmd === 'reset') {
      executeAction('reset');
      return;
    }
    const sectorMatch = cmd.match(/^sector\s*([1-5])$/);
    if (sectorMatch) {
      const map = { 1: 'identity', 2: 'gatekeeper', 3: 'crimenexus', 4: 'schemesetu', 5: 'archive' };
      executeAction(`sector:${map[sectorMatch[1]]}`);
      return;
    }
    pushLog(`Unknown command "${cmd}". Type "help" for available commands.`);
  };

  const filtered = QUICK_ACTIONS.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-16 sm:pt-24"
      style={{ backgroundColor: 'rgba(5, 6, 8, 0.72)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette and Terminal"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-xl overflow-hidden rounded-[8px] border"
        style={{
          borderColor: 'var(--border-strong)',
          backgroundColor: 'var(--bg-surface)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal input header */}
        <form
          onSubmit={handleTerminalSubmit}
          className="flex items-center gap-2.5 border-b px-4 py-3"
          style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-canvas)' }}
        >
          <Terminal size={15} style={{ color: 'var(--accent-signal)' }} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Filter actions or type command ("help", "scan", "sector 2")...'
            aria-label="Command palette input"
            className="font-mono-telemetry w-full bg-transparent text-xs outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-[4px] p-1"
            style={{ color: 'var(--text-muted)' }}
          >
            <X size={15} />
          </button>
        </form>

        {/* Terminal output log */}
        <div
          className="font-mono-telemetry border-b px-4 py-2.5 text-[11px] leading-relaxed"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-elevated)',
            color: 'var(--accent-signal)',
          }}
          aria-live="polite"
        >
          {output.map((line, i) => (
            <div key={i} className="truncate">
              &gt; {line}
            </div>
          ))}
        </div>

        {/* Actions */}
        <ul className="max-h-64 overflow-y-auto divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
          {filtered.map((action) => (
            <li key={action.id} style={{ borderColor: 'var(--border-hairline)' }}>
              <button
                type="button"
                onClick={() => executeAction(action.id)}
                className="flex w-full items-center justify-between px-4 py-2.5 text-left text-xs transition-colors hover:opacity-90"
                style={{ color: 'var(--text-primary)' }}
              >
                <span className="inline-flex items-center gap-2">
                  {action.id === 'hud' && <Home size={13} style={{ color: 'var(--accent-signal)' }} aria-hidden="true" />}
                  {action.id === 'audio' && <Volume2 size={13} style={{ color: 'var(--accent-signal)' }} aria-hidden="true" />}
                  {action.id === 'reset' && <RotateCcw size={13} style={{ color: 'var(--accent-alert)' }} aria-hidden="true" />}
                  {action.label}
                </span>
                <span className="font-mono-telemetry text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  {action.group}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* External Quick Links */}
        <div
          className="font-mono-telemetry flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2.5 text-[11px]"
          style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-canvas)' }}
        >
          <div className="flex flex-wrap gap-3">
            {resumeUrl && (
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline" style={{ color: 'var(--accent-signal)' }}>
                Resume <ArrowUpRight size={11} aria-hidden="true" />
              </a>
            )}
            <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline" style={{ color: 'var(--text-secondary)' }}>
              GitHub <ArrowUpRight size={11} aria-hidden="true" />
            </a>
            <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:underline" style={{ color: 'var(--text-secondary)' }}>
              LinkedIn <ArrowUpRight size={11} aria-hidden="true" />
            </a>
            <a href={profile.contact.emailHref} className="inline-flex items-center gap-1 hover:underline" style={{ color: 'var(--text-secondary)' }}>
              Email
            </a>
          </div>
          <span style={{ color: 'var(--text-muted)' }}>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
