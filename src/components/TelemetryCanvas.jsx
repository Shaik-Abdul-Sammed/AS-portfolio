import { useEffect, useRef } from 'react';

/**
 * High-craft interactive Canvas2D cyber-telemetry engine (zero external libs):
 * - Connected constellation node mesh reacting to pointer proximity
 * - Expanding sonar ping rings triggered on click
 * - Rotating radar sweep + dual-axis data packet traces
 * - DPR capped at 2, pauses off-screen / hidden tab, static under reduced motion
 */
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
    let angle = 0.65;
    let packetT = 0;
    let pointer = { x: -999, y: -999, nx: 0, ny: 0 };
    const pings = [];
    let nodes = [];

    const initNodes = (w, h) => {
      const count = w < 640 ? 22 : 42;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: ((i * 197.3) % Math.max(1, w)),
        y: ((i * 131.7) % Math.max(1, h)),
        vx: (((i % 7) - 3) * 0.08) || 0.12,
        vy: (((i % 5) - 2) * 0.08) || -0.1,
        amber: i % 9 === 0,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes(w, h);
    };

    const drawFrame = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w <= 0 || h <= 0) return;

      const isLight =
        document.documentElement.getAttribute('data-theme') === 'light';
      const gridColor = isLight ? 'rgba(15,20,25,0.04)' : 'rgba(243,244,246,0.032)';
      const ringColor = isLight ? 'rgba(14,116,144,0.12)' : 'rgba(34,211,238,0.13)';
      const sweepColor = isLight ? 'rgba(14,116,144,0.08)' : 'rgba(34,211,238,0.09)';
      const signalRGB = isLight ? '14, 116, 144' : '34, 211, 238';
      const alertRGB = isLight ? '180, 83, 9' : '245, 158, 11';

      ctx.clearRect(0, 0, w, h);

      // Hairline architectural grid with pointer parallax
      const step = 64;
      const offX = (pointer.nx * 10) % step;
      const offY = (pointer.ny * 10) % step;
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = offX - step; x <= w + step; x += step) {
        const px = Math.round(x) + 0.5;
        ctx.moveTo(px, 0);
        ctx.lineTo(px, h);
      }
      for (let y = offY - step; y <= h + step; y += step) {
        const py = Math.round(y) + 0.5;
        ctx.moveTo(0, py);
        ctx.lineTo(w, py);
      }
      ctx.stroke();

      // Radar focal hub
      const cx = w * (0.72 - (activeIndex % 4) * 0.08) + pointer.nx * 18;
      const cy = Math.min(h * 0.4, 280) + pointer.ny * 12;
      const maxR = Math.min(w, h) * 0.42;

      ctx.strokeStyle = ringColor;
      for (let i = 1; i <= 3; i += 1) {
        ctx.beginPath();
        ctx.arc(cx, cy, (maxR / 3) * i, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Sweep arc
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      const grad = ctx.createLinearGradient(0, 0, maxR, 0);
      grad.addColorStop(0, sweepColor);
      grad.addColorStop(1, `rgba(${signalRGB}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, maxR, -0.26, 0.02);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Constellation nodes + dynamic links
      const linkDist = 115;
      const mouseDist = 155;
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }

        // Link to pointer
        const md = Math.hypot(pointer.x - n.x, pointer.y - n.y);
        if (md < mouseDist) {
          ctx.strokeStyle = `rgba(${n.amber ? alertRGB : signalRGB}, ${(1 - md / mouseDist) * 0.36})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }

        // Link to nearby nodes
        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j];
          const d = Math.hypot(m.x - n.x, m.y - n.y);
          if (d < linkDist) {
            ctx.strokeStyle = `rgba(${signalRGB}, ${(1 - d / linkDist) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        // Node dot
        ctx.fillStyle = `rgba(${n.amber ? alertRGB : signalRGB}, ${md < mouseDist ? 0.85 : 0.42})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.amber ? 2.2 : 1.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Click sonar pings
      for (let i = pings.length - 1; i >= 0; i -= 1) {
        const p = pings[i];
        p.r += 2.6;
        p.alpha -= 0.018;
        if (p.alpha <= 0) {
          pings.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${signalRGB}, ${p.alpha})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Data-packet traces racing along grid lines
      if (!prefersReduced) {
        const y1 = Math.round(step * 2 + offY) + 0.5;
        const y2 = Math.round(step * 5 + offY) + 0.5;
        const y3 = Math.round(step * 8 + offY) + 0.5;
        ctx.fillStyle = `rgba(${signalRGB}, 0.55)`;
        ctx.fillRect(((packetT * w * 0.9) % (w + 90)) - 45, y1 - 1, 24, 2);
        ctx.fillRect(((packetT * w * 0.55 + 280) % (w + 90)) - 45, y3 - 1, 16, 2);
        ctx.fillStyle = `rgba(${alertRGB}, 0.48)`;
        ctx.fillRect(w - ((packetT * w * 0.7 + 140) % (w + 90)) + 45, y2 - 1, 18, 2);
      }
    };

    const onPointerMove = (e) => {
      if (prefersReduced) return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointer.ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const onPointerDown = (e) => {
      if (prefersReduced) return;
      if (pings.length < 4) {
        pings.push({ x: e.clientX, y: e.clientY, r: 6, alpha: 0.55 });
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
        angle += 0.006;
        packetT += 0.0018;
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
