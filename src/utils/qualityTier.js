/**
 * Pure quality-tier detection helper (unit-testable, zero external deps).
 * ULTRA:  WebGL2 + desktop (>= 4 cores) + normal motion
 * HIGH:   WebGL2 / WebGL1 mobile or mid-tier
 * LITE:   prefers-reduced-motion or no WebGL
 */
export function detectQualityTier({
  reducedMotion = false,
  webgl2 = false,
  hardwareConcurrency = 4,
} = {}) {
  if (reducedMotion) return 'LOW';
  if (webgl2 && hardwareConcurrency >= 4) return 'HIGH';
  return 'MEDIUM';
}

export function getCinematicTier(qualityTier) {
  if (qualityTier === 'HIGH') return 'ULTRA';
  if (qualityTier === 'MEDIUM') return 'HIGH';
  return 'LITE';
}

export function getBrowserQualityTier() {
  if (typeof window === 'undefined') return 'MEDIUM';
  const reducedMotion = Boolean(
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  if (reducedMotion) return 'LOW';

  let webgl2 = false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    webgl2 = Boolean(gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    webgl2 = false;
  }

  const hardwareConcurrency =
    typeof navigator !== 'undefined' && navigator.hardwareConcurrency
      ? navigator.hardwareConcurrency
      : 4;

  return detectQualityTier({ reducedMotion, webgl2, hardwareConcurrency });
}
