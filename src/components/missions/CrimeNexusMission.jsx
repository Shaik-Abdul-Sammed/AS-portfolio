import { useEffect, useState, useMemo, useRef } from 'react';
import { ArrowUpRight, CheckCircle2, AlertTriangle, RotateCcw, Pause, Play } from 'lucide-react';
import { repoUrl } from '../../data/portfolioData';
import { playBlip } from '../../utils/synthAudio';

/**
 * Sector 03: CRIMENEXUS 3D // Rotatable Multi-Source Link Analysis Graph
 * True 3D vec3 projection (mouse/touch drag + arrow keys + auto-orbit toggle).
 * Toggle telemetry layers (CDR, Banking, ANPR, IoT) and isolate the highest-risk cluster.
 * All data is synthetic walkthrough telemetry.
 */

const LAYERS = [
  { id: 'cdr', label: 'CDR (Telecom)' },
  { id: 'bank', label: 'Banking' },
  { id: 'anpr', label: 'ANPR (Plates)' },
  { id: 'iot', label: 'IoT / CCTV' },
];

const NODES_3D = [
  { id: 'A1', label: 'Tower-04', cluster: 'north', x: -1.45, y: -0.45, z: -0.35 },
  { id: 'A2', label: 'SIM-882', cluster: 'north', x: -0.95, y: -0.65, z: 0.45 },
  { id: 'A3', label: 'Acct-19F', cluster: 'north', x: -1.15, y: 0.25, z: -0.1 },
  { id: 'B1', label: 'Node-X1', cluster: 'corridor', x: 0.45, y: -0.55, z: 0.25 },
  { id: 'B2', label: 'Mule-09', cluster: 'corridor', x: 1.25, y: -0.45, z: -0.45 },
  { id: 'B3', label: 'Veh-AP09', cluster: 'corridor', x: 0.72, y: 0.35, z: 0.55 },
  { id: 'B4', label: 'SIM-404', cluster: 'corridor', x: 1.4, y: 0.28, z: 0.15 },
  { id: 'C1', label: 'Shop-12', cluster: 'south', x: -0.35, y: 0.78, z: -0.5 },
  { id: 'C2', label: 'Cam-07', cluster: 'south', x: 0.32, y: 0.85, z: -0.25 },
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
  { id: 'north', label: 'Cluster A · Tower-04 Ring' },
  { id: 'corridor', label: 'Cluster B · Corridor Syndicate' },
  { id: 'south', label: 'Cluster C · South Perimeter' },
];

function project3D(p, rotX, rotY) {
  const cy = Math.cos(rotY);
  const sy = Math.sin(rotY);
  const cx = Math.cos(rotX);
  const sx = Math.sin(rotX);
  const x1 = p.x * cy + p.z * sy;
  const z1 = -p.x * sy + p.z * cy;
  const y2 = p.y * cx - z1 * sx;
  const z2 = p.y * sx + z1 * cx;
  const fov = 340;
  const depth = 3.7 + z2;
  const scale = fov / Math.max(1.2, depth);
  return {
    x: 295 + x1 * scale,
    y: 145 + y2 * scale,
    z: z2,
    r: Math.max(5.5, Math.min(11, scale * 0.085)),
  };
}

export default function CrimeNexusMission({ onComplete, audioEnabled = false }) {
  const [activeLayers, setActiveLayers] = useState(['cdr', 'bank']);
  const [selectedCluster, setSelectedCluster] = useState(null);
  const [result, setResult] = useState(null);
  const [rot, setRot] = useState({ x: 0.18, y: 0.25 });
  const [autoOrbit, setAutoOrbit] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  });
  const dragRef = useRef(null);

  useEffect(() => {
    if (!autoOrbit) return undefined;
    let rafId = null;
    const tick = () => {
      setRot((prev) => ({ x: prev.x, y: prev.y + 0.0045 }));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoOrbit]);

  const projectedMap = useMemo(() => {
    const map = new Map();
    for (const n of NODES_3D) {
      map.set(n.id, { ...n, ...project3D(n, rot.x, rot.y) });
    }
    return map;
  }, [rot]);

  const visibleEdges = useMemo(
    () => EDGES.filter((e) => activeLayers.includes(e.layer)),
    [activeLayers]
  );

  const clusterScores = useMemo(() => {
    const counts = { north: 0, corridor: 0, south: 0 };
    for (const edge of visibleEdges) {
      const a = projectedMap.get(edge.from);
      const b = projectedMap.get(edge.to);
      if (a && b && a.cluster === b.cluster) {
        counts[a.cluster] += edge.weight;
      }
    }
    return counts;
  }, [visibleEdges, projectedMap]);

  const toggleLayer = (id) => {
    playBlip('tap', audioEnabled);
    setActiveLayers((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handlePointerDown = (e) => {
    dragRef.current = { x: e.clientX, y: e.clientY, rx: rot.x, ry: rot.y };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setAutoOrbit(false);
    setRot({
      x: Math.max(-0.9, Math.min(0.9, dragRef.current.rx + dy * 0.007)),
      y: dragRef.current.ry + dx * 0.008,
    });
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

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

    if (isCorrect && onComplete) onComplete(earned);
  };

  const reset = () => {
    setSelectedCluster(null);
    setResult(null);
    setActiveLayers(['cdr', 'bank']);
    setRot({ x: 0.18, y: 0.25 });
  };

  const sortedNodes = useMemo(
    () => Array.from(projectedMap.values()).sort((a, b) => b.z - a.z),
    [projectedMap]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono-telemetry mb-1 text-[11px] uppercase tracking-[0.08em]" style={{ color: 'var(--accent-signal)' }}>
            Sector 03 // 3D Link Analysis
          </p>
          <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
            CRIMENEXUS 3D — Multi-Source Cluster Detection
          </h3>
          <p className="mt-1 max-w-[60ch] text-sm" style={{ color: 'var(--text-secondary)' }}>
            Drag or use arrows to orbit the 3D syndicate graph, toggle telemetry layers, and flag the highest-risk cluster.{' '}
            <span style={{ color: 'var(--text-muted)' }}>Synthetic walkthrough data.</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoOrbit((v) => !v)}
            className="font-mono-telemetry inline-flex items-center gap-1.5 rounded-[4px] border px-2.5 py-1 text-[11px] uppercase"
            style={{
              borderColor: autoOrbit ? 'var(--accent-signal)' : 'var(--border-hairline)',
              color: autoOrbit ? 'var(--accent-signal)' : 'var(--text-secondary)',
              backgroundColor: 'var(--bg-canvas)',
            }}
          >
            {autoOrbit ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
            {autoOrbit ? 'Orbit On' : 'Orbit Off'}
          </button>
          <a
            href={repoUrl('CRIMENEXUS')}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-telemetry inline-flex items-center gap-1 text-xs underline-offset-4 hover:underline"
            style={{ color: 'var(--accent-signal)' }}
          >
            Repo
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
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
              className="console-btn font-mono-telemetry rounded-[4px] border px-2.5 py-1 text-[11px]"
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

      {/* 3D Interactive SVG Viewport */}
      <div
        className="overflow-hidden rounded-[8px] border p-2 select-none"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-canvas)',
          cursor: dragRef.current ? 'grabbing' : 'grab',
          touchAction: 'none',
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') { e.preventDefault(); setAutoOrbit(false); setRot((r) => ({ ...r, y: r.y - 0.14 })); }
          if (e.key === 'ArrowRight') { e.preventDefault(); setAutoOrbit(false); setRot((r) => ({ ...r, y: r.y + 0.14 })); }
          if (e.key === 'ArrowUp') { e.preventDefault(); setAutoOrbit(false); setRot((r) => ({ ...r, x: Math.max(-0.9, r.x - 0.12) })); }
          if (e.key === 'ArrowDown') { e.preventDefault(); setAutoOrbit(false); setRot((r) => ({ ...r, x: Math.min(0.9, r.x + 0.12) })); }
        }}
      >
        <svg
          viewBox="0 0 590 290"
          className="h-auto w-full"
          role="img"
          aria-label="Rotatable 3D multi-source link analysis graph with three clusters"
        >
          {/* Edges */}
          {visibleEdges.map((edge, idx) => {
            const a = projectedMap.get(edge.from);
            const b = projectedMap.get(edge.to);
            if (!a || !b) return null;
            const highRisk = a.cluster === 'corridor' && b.cluster === 'corridor';
            const avgZ = (a.z + b.z) * 0.5;
            return (
              <line
                key={`${edge.from}-${edge.to}-${idx}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={highRisk ? 'var(--accent-alert)' : 'var(--accent-signal)'}
                strokeWidth={highRisk ? 2 : 1.4}
                strokeOpacity={Math.max(0.28, Math.min(0.95, (1.5 - avgZ) / 2.2))}
              />
            );
          })}

          {/* Depth-sorted 3D nodes */}
          {sortedNodes.map((node) => {
            const isSelected = selectedCluster === node.cluster;
            const isHigh = node.cluster === 'corridor' && activeLayers.length === 4;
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
                  r={isSelected ? node.r + 2 : node.r}
                  fill="var(--bg-surface)"
                  stroke={
                    isHigh
                      ? 'var(--accent-alert)'
                      : isSelected
                        ? 'var(--accent-signal)'
                        : 'var(--border-strong)'
                  }
                  strokeWidth={2}
                />
                <text
                  x={node.x}
                  y={node.y + node.r + 12}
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
              className="console-btn rounded-[6px] border p-4 text-left"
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
          className="console-btn font-mono-telemetry rounded-[4px] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.06em] disabled:opacity-40"
          style={{ backgroundColor: 'var(--accent-signal)', color: 'var(--bg-canvas)' }}
        >
          Flag Selected Cluster
        </button>
      )}
    </div>
  );
}
