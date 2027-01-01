import { useEffect, useRef } from 'react';

/**
 * Production Canvas2D telemetry plane (< 4 KB, zero external libs):
 * - Procedural 1px hairline grid with gentle pointer/sector parallax
 * - Radar sweep + subtle data packet traces strictly in signal cyan & alert amber
 * - DPR capped at 2, pauses via IntersectionObserver & visibilityState
 * - Frame throttle fallback when rendering slows
 * - Completely static single frame under prefers-reduced-motion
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
    let pointerX = 0;
    let pointerY = 0;
    let packetT = 0;
    let lastTime = 0;
    let lowFps = false;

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
      const gridColor = isLight ? 'rgba(15,20,25,0.045)' : 'rgba(243,244,246,0.028)';
      const ringColor = isLight ? 'rgba(14,116,144,0.12)' : 'rgba(34,211,238,0.10)';
      const sweepColor = isLight ? 'rgba(14,116,144,0.07)' : 'rgba(34,211,238,0.065)';
      const signalColor = isLight ? 'rgba(14,116,144,0.45)' : 'rgba(34,211,238,0.45)';
      const alertColor = isLight ? 'rgba(180,83,9,0.40)' : 'rgba(245,158,11,0.38)';

      ctx.clearRect(0, 0, w, h);

      // Subtle hairline grid with slight parallax offset
      const step = 64;
      const offX = ((pointerX * 8) % step);
      const offY = ((pointerY * 8) % step);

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

      // Radar focal node reacts to active sector + pointer
      const cx = w * (0.72 - (activeIndex % 4) * 0.08) + pointerX * 14;
      const cy = Math.min(h * 0.38, 250) + pointerY * 10;
      const maxR = Math.min(w, h) * 0.4;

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
      grad.addColorStop(1, 'rgba(34,211,238,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, maxR, -0.2, 0.02);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Two restrained data-packet traces traveling along hairline tracks
      if (!lowFps && !prefersReduced) {
        const rowY1 = Math.round(step * 2 + offY) + 0.5;
        const rowY2 = Math.round(step * 5 + offY) + 0.5;
        const px1 = (packetT * w * 0.9) % (w + 80) - 40;
        const px2 = w - ((packetT * w * 0.65 + 160) % (w + 80)) + 40;

        ctx.fillStyle = signalColor;
        ctx.fillRect(px1, rowY1 - 1, 18, 2);

        ctx.fillStyle = alertColor;
        ctx.fillRect(px2, rowY2 - 1, 12, 2);
      }
    };

    const onPointerMove = (e) => {
      if (prefersReduced) return;
      pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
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

    const tick = (now) => {
      if (visible && document.visibilityState === 'visible') {
        if (lastTime) {
          const dt = now - lastTime;
          if (dt > 50) lowFps = true;
          else if (dt < 26) lowFps = false;
        }
        lastTime = now;
        angle += lowFps ? 0.002 : 0.004;
        packetT += lowFps ? 0.0005 : 0.0012;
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
    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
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
