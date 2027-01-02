/**
 * Original anime-inspired cartoon mascot squad (zero copyrighted IP, pure SVG).
 * - SHINOBU: stealth ninja-bot sentinel (cyan/navy headband + star emblem)
 * - BOCHI:   cheerful mischievous buddy-bot (amber/coral hoodie + bright grin)
 * - GIZMO:   round pocket-gadget bot (sky-blue sphere + golden bell badge)
 */

export function ShinobuBot({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" role="img" aria-label="Shinobu ninja companion">
      <rect x="14" y="14" width="36" height="36" rx="14" fill="#0f2942" stroke="#22d3ee" strokeWidth="2" />
      <rect x="14" y="20" width="36" height="6" fill="#22d3ee" />
      <path d="M50 23 L59 18 L57 26 Z" fill="#22d3ee" />
      <circle cx="32" cy="23" r="3" fill="#0a0b0d" />
      <rect x="20" y="29" width="24" height="12" rx="6" fill="#f8fafc" />
      <circle cx="26" cy="35" r="2.8" fill="#0f172a" />
      <circle cx="38" cy="35" r="2.8" fill="#0f172a" />
      <circle cx="27" cy="34" r="1" fill="#ffffff" />
      <circle cx="39" cy="34" r="1" fill="#ffffff" />
      <circle cx="21" cy="39" r="2" fill="#f472b6" opacity="0.6" />
      <circle cx="43" cy="39" r="2" fill="#f472b6" opacity="0.6" />
    </svg>
  );
}

export function BochiBot({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" role="img" aria-label="Bochi cheerful companion">
      <circle cx="32" cy="32" r="20" fill="#fde68a" stroke="#f59e0b" strokeWidth="2" />
      <path d="M18 22 Q32 10 46 22" fill="#1e293b" />
      <rect x="20" y="23" width="9" height="3" rx="1.5" fill="#0f172a" />
      <rect x="35" y="23" width="9" height="3" rx="1.5" fill="#0f172a" />
      <circle cx="25" cy="31" r="3" fill="#0f172a" />
      <circle cx="39" cy="31" r="3" fill="#0f172a" />
      <circle cx="26" cy="30" r="1" fill="#ffffff" />
      <circle cx="40" cy="30" r="1" fill="#ffffff" />
      <path d="M24 39 Q32 46 40 39" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <rect x="20" y="49" width="24" height="8" rx="4" fill="#ef4444" />
    </svg>
  );
}

export function GizmoBot({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" role="img" aria-label="Gizmo gadget companion">
      <circle cx="32" cy="30" r="21" fill="#0ea5e9" stroke="#bae6fd" strokeWidth="2" />
      <circle cx="32" cy="34" r="15" fill="#f8fafc" />
      <ellipse cx="27" cy="22" rx="4.5" ry="5.5" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.2" />
      <ellipse cx="37" cy="22" rx="4.5" ry="5.5" fill="#f8fafc" stroke="#0f172a" strokeWidth="1.2" />
      <circle cx="28" cy="23" r="2" fill="#0f172a" />
      <circle cx="36" cy="23" r="2" fill="#0f172a" />
      <circle cx="32" cy="28" r="2.8" fill="#ef4444" />
      <path d="M23 36 Q32 44 41 36" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" fill="none" />
      <rect x="18" y="46" width="28" height="4" rx="2" fill="#ef4444" />
      <circle cx="32" cy="50" r="4.5" fill="#fbbf24" stroke="#92400e" strokeWidth="1.2" />
    </svg>
  );
}

export function SectionHost({ character = 'shinobu', eyebrow, title, quote }) {
  const map = {
    shinobu: { name: 'SHINOBU', role: 'Security Sentinel', accent: '#22d3ee', node: <ShinobuBot size={52} /> },
    bochi: { name: 'BOCHI', role: 'Energy Buddy', accent: '#fbbf24', node: <BochiBot size={52} /> },
    gizmo: { name: 'GIZMO', role: 'Gadget Guide', accent: '#38bdf8', node: <GizmoBot size={52} /> },
  };
  const host = map[character] || map.shinobu;

  return (
    <div className="host-banner mb-8 flex flex-col gap-4 rounded-[10px] border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="flex items-start gap-3.5 sm:items-center">
        <div
          className="inline-flex shrink-0 animate-bounce rounded-[10px] border p-1.5"
          style={{
            borderColor: host.accent,
            backgroundColor: 'rgba(10, 11, 13, 0.78)',
            animationDuration: '2.6s',
          }}
        >
          {host.node}
        </div>
        <div>
          <p
            className="font-mono-telemetry mb-1 text-[10px] uppercase tracking-[0.1em]"
            style={{ color: host.accent }}
          >
            {eyebrow}
          </p>
          <h2
            className="text-xl sm:text-2xl font-bold leading-tight tracking-[-0.02em]"
            style={{ color: 'var(--text-primary)' }}
          >
            {title}
          </h2>
        </div>
      </div>

      {/* Comic / Cyber Speech Bubble */}
      <div
        className="host-bubble font-mono-telemetry relative max-w-sm rounded-[8px] border px-3.5 py-2 text-[11px] leading-relaxed"
        style={{
          borderColor: host.accent,
          backgroundColor: 'rgba(10, 11, 13, 0.75)',
          color: 'var(--text-primary)',
        }}
      >
        <span className="mr-1.5 font-semibold" style={{ color: host.accent }}>
          {host.name}:
        </span>
        “{quote}”
      </div>
    </div>
  );
}

export default function MascotSquad({ compact = false }) {
  const size = compact ? 36 : 48;
  const items = [
    { id: 'shinobu', name: 'SHINOBU', role: 'Security', node: <ShinobuBot size={size} /> },
    { id: 'bochi', name: 'BOCHI', role: 'Energy', node: <BochiBot size={size} /> },
    { id: 'gizmo', name: 'GIZMO', role: 'Gadgets', node: <GizmoBot size={size} /> },
  ];

  return (
    <div
      className="flex flex-wrap items-center gap-2.5"
      role="group"
      aria-label="Original animated portfolio mascot squad"
    >
      {items.map((item, i) => (
        <div
          key={item.id}
          className="console-btn flex items-center gap-2 rounded-[8px] border px-2.5 py-1.5"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'rgba(15, 23, 42, 0.72)',
          }}
        >
          <span
            className="inline-flex animate-bounce"
            style={{ animationDuration: `${2.1 + i * 0.3}s` }}
          >
            {item.node}
          </span>
          <div className="font-mono-telemetry leading-tight">
            <div className="text-[10px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              {item.name}
            </div>
            <div className="text-[9px] uppercase" style={{ color: 'var(--accent-signal)' }}>
              {item.role}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
