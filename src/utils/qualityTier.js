/**
 * Pure quality-tier detection helper (unit-testable, zero external deps).
 * HIGH:   WebGL2 + normal motion + >= 4 CPU cores
 * MEDIUM: Canvas2D fallback / lower-core device
 * LOW:    prefers-reduced-motion enabled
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

export function getBrowserQualityTier() {
  if (typeof window === 'undefined') return 'MEDIUM';
  const reducedMotion = Boolean(
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  if (reducedMotion) return 'LOW';

  let webgl2 = false;
  try {
    const canvas = document.createElement('canvas');
    webgl2 = Boolean(canvas.getContext('webgl2'));
  } catch {
    webgl2 = false;
  }

  const hardwareConcurrency =
    typeof navigator !== 'undefined' && navigator.hardwareConcurrency
      ? navigator.hardwareConcurrency
      : 4;

  return detectQualityTier({ reducedMotion, webgl2, hardwareConcurrency });
}
