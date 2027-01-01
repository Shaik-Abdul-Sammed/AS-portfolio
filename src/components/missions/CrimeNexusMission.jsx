import { useState, useMemo } from 'react';
import { ArrowUpRight, CheckCircle2, AlertTriangle, RotateCcw } from 'lucide-react';
import { repoUrl } from '../../data/portfolioData';
import { playBlip } from '../../utils/synthAudio';

/**
 * Mission 03: CRIMENEXUS // Link Analysis Inspector
 * Pure SVG interactive knowledge-graph puzzle tied to CRIMENEXUS repo.
 * Toggle telemetry layers (CDR, Banking, ANPR, IoT) and identify the highest-risk cluster.
 * All data is synthetic walkthrough telemetry.
 */

const LAYERS = [
  { id: 'cdr', label: 'CDR (Telecom)' },
  { id: 'bank', label: 'Banking' },
  { id: 'anpr', label: 'ANPR (Plates)' },
  { id: 'iot', label: 'IoT / CCTV' },
];

const NODES = [
  { id: 'A1', label: 'Tower-04', cluster: 'north', x: 95, y: 70 },
  { id: 'A2', label: 'SIM-882', cluster: 'north', x: 185, y: 55 },
  { id: 'A3', label: 'Acct-19F', cluster: 'north', x: 145, y: 145 },
  { id: 'B1', label: 'Node-X1', cluster: 'corridor', x: 355, y: 65 },
  { id: 'B2', label: 'Mule-09', cluster: 'corridor', x: 465, y: 60 },
  { id: 'B3', label: 'Veh-AP09', cluster: 'corridor', x: 390, y: 165 },
  { id: 'B4', label: 'SIM-404', cluster: 'corridor', x: 505, y: 155 },
  { id: 'C1', label: 'Shop-12', cluster: 'south', x: 255, y: 235 },
  { id: 'C2', label: 'Cam-07', cluster: 'south', x: 375, y: 250 },
];

const EDGES = [
  { from: 'A1', to: 'A2', layer: 'cdr', weight: 1 },
  { from: 'A2', to: 'A3', layer: 'bank', weight: 1 },
  { from: 'B1', to: 'B2', layer: 'bank', weight: 2 },
  { from: 'B2', to: 'B4', layer: 'cdr', weight: 2 },
  { from: 'B1', to: 'B3', layer: 'anpr', weight: 2 },
  { from: 'B3', to: 'B4', layer: 'iot', weight: 2 },
  { from: 'B1', to: 'B4', layer: 'cdr', weight: 2 },
  { from: 'C1', to: 'C2', layer: 'iot', weight: 1 },
  { from: 'B3', to: 'C2', layer: 'anpr', weight: 1 },
];

const CLUSTERS = [
  {
    id: 'north',
    label: 'Cluster A · Tower-04 Ring',
    detail: '2 links across CDR and Banking. Standard retail pattern with no ANPR or IoT corroboration.',
    risk: 'LOW',
  },
  {
    id: 'corridor',
    label: 'Cluster B · Corridor Syndicate',
    detail: '5 cross-layer links spanning all 4 telemetry sources (CDR, Banking, ANPR, IoT). Highest convergence.',
    risk: 'HIGH',
  },
  {
    id: 'south',
    label: 'Cluster C · South Perimeter',
    detail: 'Isolated CCTV proximity edge with single transient vehicle overlap.',
    risk: 'MODERATE',
  },
];

export default function CrimeNexusMission({ onComplete, audioEnabled = false }) {
  const [activeLayers, setActiveLayers] = useState(['cdr', 'bank']);
  const [selectedCluster, setSelectedCluster] = useState(null);
  const [result, setResult] = useState(null);

  const nodeMap = useMemo(() => new Map(NODES.map((n) => [n.id, n])), []);

  const visibleEdges = useMemo(
    () => EDGES.filter((e) => activeLayers.includes(e.layer)),
    [activeLayers]
  );

  const toggleLayer = (id) => {
    playBlip('tap', audioEnabled);
    setActiveLayers((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const clusterScores = useMemo(() => {
    const counts = { north: 0, corridor: 0, south: 0 };
    for (const edge of visibleEdges) {
      const a = nodeMap.get(edge.from);
      const b = nodeMap.get(edge.to);
      if (a && b && a.cluster === b.cluster) {
        counts[a.cluster] += edge.weight;
      }
    }
    return counts;
  }, [visibleEdges, nodeMap]);

  const submitCluster = () => {
    if (!selectedCluster) return;
    const isCorrect = selectedCluster === 'corridor';
    const layerBonus = activeLayers.length === 4 ? 100 : 40;
    const earned = isCorrect ? 200 + layerBonus : 0;

    playBlip(isCorrect ? 'success' : 'alert', audioEnabled);
    setResult({
      correct: isCorrect,
      score: earned,
      headline: isCorrect
        ? 'High-Risk Cluster Isolated'
        : 'False Lead — Re-check Cross-Layer Links',
      detail: isCorrect
        ? 'Cluster B converges across CDR, Banking, ANPR, and IoT — matching the highest correlation density.'
        : 'Enable all 4 telemetry layers to spot the 5-edge convergence in Cluster B (Corridor Syndicate).',
    });

    if (isCorrect && onComplete) {
      onComplete(earned);
    }
  };

  const reset = () => {
    setSelectedCluster(null);
    setResult(null);
    setActiveLayers(['cdr', 'bank']);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono-telemetry mb-1 text-[11px] uppercase tracking-[0.08em]" style={{ color: 'var(--accent-signal)' }}>
            Mission 03 // Link Analysis
          </p>
          <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
            CRIMENEXUS — Multi-Source Cluster Detection
          </h3>
          <p className="mt-1 max-w-[60ch] text-sm" style={{ color: 'var(--text-secondary)' }}>
            Toggle telemetry layers to fuse isolated records, then flag the highest-risk syndicate cluster.{' '}
            <span style={{ color: 'var(--text-muted)' }}>Synthetic walkthrough data.</span>
          </p>
        </div>

        <a
          href={repoUrl('CRIMENEXUS')}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono-telemetry inline-flex items-center gap-1 text-xs underline-offset-4 hover:underline"
          style={{ color: 'var(--accent-signal)' }}
        >
          CRIMENEXUS repo
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>

      {/* Telemetry Layer Toggles */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Toggle telemetry layers">
        <span className="font-mono-telemetry mr-1 text-[10px] uppercase tracking-[0.08em]" style={{ color: 'var(--text-muted)' }}>
          Layers:
        </span>
        {LAYERS.map((layer) => {
          const active = activeLayers.includes(layer.id);
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => toggleLayer(layer.id)}
              aria-pressed={active}
              className="font-mono-telemetry rounded-[4px] border px-2.5 py-1 text-[11px] transition-colors"
              style={{
                borderColor: active ? 'var(--accent-signal)' : 'var(--border-hairline)',
                backgroundColor: active ? 'var(--accent-signal-tint)' : 'var(--bg-canvas)',
                color: active ? 'var(--accent-signal)' : 'var(--text-secondary)',
              }}
            >
              {layer.label}
            </button>
          );
        })}
      </div>

      {/* Pure SVG Knowledge Graph */}
      <div
        className="overflow-x-auto rounded-[8px] border p-3"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-canvas)',
        }}
      >
        <svg
          viewBox="0 0 590 290"
          className="h-auto w-full min-w-[520px]"
          role="img"
          aria-label="Synthetic multi-source link analysis graph with three clusters"
        >
          {/* Cluster halos */}
          <ellipse cx="142" cy="94" rx="88" ry="74" fill="none" stroke="var(--border-hairline)" strokeDasharray="4 4" />
          <ellipse
            cx="430"
            cy="112"
            rx="115"
            ry="84"
            fill={selectedCluster === 'corridor' ? 'rgba(245,158,11,0.08)' : 'none'}
            stroke={selectedCluster === 'corridor' ? 'var(--accent-alert)' : 'var(--border-strong)'}
            strokeDasharray="4 4"
          />
          <ellipse cx="315" cy="242" rx="95" ry="36" fill="none" stroke="var(--border-hairline)" strokeDasharray="4 4" />

          {/* Edges */}
          {visibleEdges.map((edge, idx) => {
            const a = nodeMap.get(edge.from);
            const b = nodeMap.get(edge.to);
            if (!a || !b) return null;
            const highRiskEdge = a.cluster === 'corridor' && b.cluster === 'corridor';
            return (
              <line
                key={`${edge.from}-${edge.to}-${idx}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={highRiskEdge ? 'var(--accent-alert)' : 'var(--accent-signal)'}
                strokeWidth={highRiskEdge ? 2 : 1.5}
                strokeOpacity={0.85}
              />
            );
          })}

          {/* Nodes */}
          {NODES.map((node) => {
            const isSelected = selectedCluster === node.cluster;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`Select ${node.label} in ${node.cluster} cluster`}
                onClick={() => {
                  playBlip('tap', audioEnabled);
                  setSelectedCluster(node.cluster);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    playBlip('tap', audioEnabled);
                    setSelectedCluster(node.cluster);
                  }
                }}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isSelected ? 10 : 8}
                  fill="var(--bg-surface)"
                  stroke={
                    node.cluster === 'corridor' && activeLayers.length === 4
                      ? 'var(--accent-alert)'
                      : isSelected
                        ? 'var(--accent-signal)'
                        : 'var(--border-strong)'
                  }
                  strokeWidth={2}
                />
                <text
                  x={node.x}
                  y={node.y + 22}
                  textAnchor="middle"
                  fill="var(--text-secondary)"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Cluster Selection */}
      <div className="grid gap-3 sm:grid-cols-3">
        {CLUSTERS.map((cluster) => {
          const active = selectedCluster === cluster.id;
          return (
            <button
              key={cluster.id}
              type="button"
              onClick={() => {
                playBlip('tap', audioEnabled);
                setSelectedCluster(cluster.id);
              }}
              aria-pressed={active}
              className="rounded-[6px] border p-4 text-left transition-colors"
              style={{
                borderColor: active ? 'var(--accent-signal)' : 'var(--border-hairline)',
                backgroundColor: active ? 'var(--accent-signal-tint)' : 'var(--bg-canvas)',
              }}
            >
              <div className="font-mono-telemetry mb-1 flex items-center justify-between text-[11px]">
                <span style={{ color: 'var(--text-muted)' }}>SCORE: {clusterScores[cluster.id]}</span>
                {active && <span style={{ color: 'var(--accent-signal)' }}>SELECTED</span>}
              </div>
              <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                {cluster.label}
              </div>
            </button>
          );
        })}
      </div>

      {result ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-4 rounded-[6px] border p-4"
          style={{
            borderColor: result.correct ? 'var(--accent-signal)' : 'var(--accent-alert)',
            backgroundColor: result.correct ? 'var(--accent-signal-tint)' : 'var(--accent-alert-tint)',
          }}
        >
          <div>
            <div className="font-mono-telemetry mb-1 flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.06em]" style={{ color: result.correct ? 'var(--accent-signal)' : 'var(--accent-alert)' }}>
              {result.correct ? <CheckCircle2 size={15} aria-hidden="true" /> : <AlertTriangle size={15} aria-hidden="true" />}
              {result.headline} {result.score > 0 && `(+${result.score} pts)`}
            </div>
            <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{result.detail}</p>
          </div>
          <button
            type="button"
            onClick={reset}
            className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-[4px] border px-3 py-1.5 text-[11px] uppercase"
            style={{ borderColor: 'var(--border-strong)', color: 'var(--text-primary)', backgroundColor: 'var(--bg-canvas)' }}
          >
            <RotateCcw size={13} aria-hidden="true" />
            Reset
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={submitCluster}
          disabled={!selectedCluster}
          className="font-mono-telemetry rounded-[4px] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.06em] disabled:opacity-40"
          style={{ backgroundColor: 'var(--accent-signal)', color: 'var(--bg-canvas)' }}
        >
          Flag Selected Cluster
        </button>
      )}
    </div>
  );
}
