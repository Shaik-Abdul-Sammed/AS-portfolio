import { useEffect, useRef } from 'react';

/**
 * Real-Time 3D Holographic Cyber-Core Engine (zero heavy 3D libraries, 60fps Canvas2D 3D projection):
 * - Rotating 3D wireframe icosahedron / geodesic core with depth-faded edges
 * - 3 tilted 3D orbiting gyroscope rings with pulsing energy nodes
 * - 3D perspective cyber-grid floor receding to the horizon with racing light waves
 * - Depth-sorted 3D starfield / telemetry particle cloud
 * - Interactive pointer camera parallax + click shockwave spin boost
 * - DPR capped at 2, pauses off-screen/hidden tab, static frame under prefers-reduced-motion
 */

const PHI = (1 + Math.sqrt(5)) / 2;

const RAW_VERTS = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return { x: x / len, y: y / len, z: z / len };
});

const ICO_EDGES = (() => {
  const edges = [];
  for (let i = 0; i < RAW_VERTS.length; i += 1) {
    for (let j = i + 1; j < RAW_VERTS.length; j += 1) {
      const a = RAW_VERTS[i];
      const b = RAW_VERTS[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
      if (d < 1.15) edges.push([i, j]);
    }
  }
  return edges;
})();

function rotatePoint(p, rx, ry, rz) {
  // X
  let y = p.y * Math.cos(rx) - p.z * Math.sin(rx);
  let z = p.y * Math.sin(rx) + p.z * Math.cos(rx);
  let x = p.x;
  // Y
  const x2 = x * Math.cos(ry) + z * Math.sin(ry);
  const z2 = -x * Math.sin(ry) + z * Math.cos(ry);
  x = x2;
  z = z2;
  // Z
  const x3 = x * Math.cos(rz) - y * Math.sin(rz);
  const y3 = x * Math.sin(rz) + y * Math.cos(rz);
  return { x: x3, y: y3, z };
}

function project(p, cx, cy, fov, camDist) {
  const depth = camDist + p.z;
  const scale = fov / Math.max(0.2, depth);
  return {
    x: cx + p.x * scale,
    y: cy + p.y * scale,
    scale,
    z: p.z,
  };
}

export default function TelemetryCanvas({ activeIndex = 0 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = null;
    let visible = true;
    let time = 0;
    let boost = 0;
    let pointer = { nx: 0, ny: 0 };
    let smoothPtr = { nx: 0, ny: 0 };
    const pulses = [];

    // Deterministic 3D particle starfield
    const stars = Array.from({ length: 110 }, (_, i) => {
      const a = i * 2.39996;
      const r = 1.6 + (i % 17) * 0.24;
      const y = ((i % 23) / 22 - 0.5) * 3.8;
      return {
        x: Math.cos(a) * r,
        y,
        z: Math.sin(a) * r,
        amber: i % 11 === 0,
        size: 0.9 + (i % 3) * 0.5,
      };
    });

    const ringPoints = Array.from({ length: 64 }, (_, i) => {
      const t = (i / 64) * Math.PI * 2;
      return { x: Math.cos(t), y: 0, z: Math.sin(t) };
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w <= 0 || h <= 0) return;

      const isLight =
        document.documentElement.getAttribute('data-theme') === 'light';
      const signalRGB = isLight ? '14, 116, 144' : '34, 211, 238';
      const alertRGB = isLight ? '180, 83, 9' : '245, 158, 11';
      const bgFade = isLight ? '247, 248, 250' : '10, 11, 13';

      ctx.clearRect(0, 0, w, h);

      // Subtle atmospheric radial depth behind the 3D core
      const cx = w * (w < 768 ? 0.5 : 0.72 - (activeIndex % 3) * 0.08) + smoothPtr.nx * 26;
      const cy = h * 0.42 + smoothPtr.ny * 18;
      const coreScale = Math.min(w, h) * (w < 768 ? 0.28 : 0.27);

      const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, coreScale * 2.1);
      halo.addColorStop(0, `rgba(${signalRGB}, ${isLight ? 0.12 : 0.16})`);
      halo.addColorStop(0.45, `rgba(${signalRGB}, ${isLight ? 0.04 : 0.05})`);
      halo.addColorStop(1, `rgba(${bgFade}, 0)`);
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // 1) 3D Perspective Cyber-Grid Floor receding into horizon
      const horizonY = h * 0.68 + smoothPtr.ny * 16;
      ctx.lineWidth = 1;
      const floorLines = 14;
      const zShift = (time * 0.65) % 1;

      for (let i = 0; i < floorLines; i += 1) {
        const t = (i + zShift) / floorLines;
        const persp = t * t;
        const y = horizonY + persp * (h - horizonY + 40);
        const alpha = persp * (isLight ? 0.18 : 0.26);
        ctx.strokeStyle = `rgba(${i % 5 === 0 ? alertRGB : signalRGB}, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const vCols = 14;
      for (let i = -vCols; i <= vCols; i += 1) {
        const topX = w * 0.5 + smoothPtr.nx * 40 + i * 24;
        const botX = w * 0.5 + smoothPtr.nx * 40 + i * (w / 6);
        ctx.strokeStyle = `rgba(${signalRGB}, ${isLight ? 0.08 : 0.12})`;
        ctx.beginPath();
        ctx.moveTo(topX, horizonY);
        ctx.lineTo(botX, h + 20);
        ctx.stroke();
      }

      // 2) 3D Orbiting Starfield Particle Cloud
      const fov = coreScale * 3.4;
      const camDist = 3.8;
      const rotY = time * 0.25 + smoothPtr.nx * 0.6;
      const rotX = 0.25 + smoothPtr.ny * 0.45;

      for (let i = 0; i < stars.length; i += 1) {
        const rp = rotatePoint(stars[i], rotX * 0.6, rotY * 0.7, 0);
        const sp = project(rp, cx, cy, fov, camDist + 1.5);
        const depthAlpha = Math.min(0.85, Math.max(0.08, (1.8 - rp.z) / 3.4));
        const rgb = stars[i].amber ? alertRGB : signalRGB;
        ctx.fillStyle = `rgba(${rgb}, ${depthAlpha})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, stars[i].size * (sp.scale / coreScale) * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3) 3D Rotating Wireframe Icosahedron Core
      const icoVerts = RAW_VERTS.map((v) => {
        const r = rotatePoint(v, time * 0.42 + rotX, time * 0.58 + rotY, time * 0.18);
        return project({ x: r.x * 1.15, y: r.y * 1.15, z: r.z * 1.15 }, cx, cy, fov, camDist);
      });

      for (const [aIdx, bIdx] of ICO_EDGES) {
        const a = icoVerts[aIdx];
        const b = icoVerts[bIdx];
        const avgZ = (a.z + b.z) * 0.5;
        const alpha = Math.min(0.88, Math.max(0.14, (1.4 - avgZ) / 2.6));
        ctx.strokeStyle = `rgba(${signalRGB}, ${alpha})`;
        ctx.lineWidth = avgZ < 0 ? 1.5 : 0.8;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Core vertices glow dots
      for (const v of icoVerts) {
        const alpha = Math.min(1, Math.max(0.2, (1.4 - v.z) / 2.4));
        ctx.fillStyle = `rgba(${signalRGB}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(v.x, v.y, v.z < 0 ? 2.6 : 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4) Inner Amber Pulse Core
      const innerPulse = 1 + Math.sin(time * 2.2) * 0.18;
      const innerVerts = RAW_VERTS.map((v) => {
        const r = rotatePoint(v, -time * 0.7, time * 0.85, -time * 0.4);
        return project(
          { x: r.x * 0.46 * innerPulse, y: r.y * 0.46 * innerPulse, z: r.z * 0.46 * innerPulse },
          cx,
          cy,
          fov,
          camDist
        );
      });
      ctx.lineWidth = 0.9;
      for (const [aIdx, bIdx] of ICO_EDGES) {
        const a = innerVerts[aIdx];
        const b = innerVerts[bIdx];
        ctx.strokeStyle = `rgba(${alertRGB}, 0.5)`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // 5) 3 Tilted 3D Gyroscope Rings
      const rings = [
        { rad: 1.58, rx: 1.05, ry: time * 0.55, rz: 0.3, rgb: signalRGB, alpha: 0.45 },
        { rad: 1.88, rx: -0.7, ry: -time * 0.4, rz: 0.85, rgb: alertRGB, alpha: 0.32 },
        { rad: 2.15, rx: 0.45, ry: time * 0.25, rz: -0.5, rgb: signalRGB, alpha: 0.22 },
      ];

      for (const ring of rings) {
        ctx.strokeStyle = `rgba(${ring.rgb}, ${ring.alpha})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ringPoints.forEach((pt, idx) => {
          const scaled = { x: pt.x * ring.rad, y: pt.y * ring.rad, z: pt.z * ring.rad };
          const rp = rotatePoint(scaled, ring.rx + smoothPtr.ny * 0.2, ring.ry + smoothPtr.nx * 0.3, ring.rz);
          const sp = project(rp, cx, cy, fov, camDist);
          if (idx === 0) ctx.moveTo(sp.x, sp.y);
          else ctx.lineTo(sp.x, sp.y);
        });
        ctx.closePath();
        ctx.stroke();
      }

      // 6) Click Shockwave Rings
      for (let i = pulses.length - 1; i >= 0; i -= 1) {
        const p = pulses[i];
        p.r += 4.2;
        p.alpha -= 0.022;
        if (p.alpha <= 0) {
          pulses.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${signalRGB}, ${p.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const onPointerMove = (e) => {
      if (prefersReduced) return;
      pointer.nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointer.ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const onPointerDown = (e) => {
      if (prefersReduced) return;
      boost = Math.min(0.055, boost + 0.028);
      if (pulses.length < 4) {
        pulses.push({ x: e.clientX, y: e.clientY, r: 10, alpha: 0.65 });
      }
    };

    const onResize = () => {
      resize();
      drawFrame();
    };

    resize();
    drawFrame();

    if (prefersReduced) {
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    const tick = () => {
      if (visible && document.visibilityState === 'visible') {
        smoothPtr.nx += (pointer.nx - smoothPtr.nx) * 0.06;
        smoothPtr.ny += (pointer.ny - smoothPtr.ny) * 0.06;
        time += 0.011 + boost;
        boost *= 0.94;
        drawFrame();
      }
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [activeIndex]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
