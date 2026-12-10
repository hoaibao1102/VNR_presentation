import confetti from 'canvas-confetti';

const CELEBRATION_COLORS = ['#D8B779', '#A83B32', '#F2E4C9', '#FBBF24'];

export function triggerCelebration(
  intensity: 'normal' | 'grand' = 'normal',
  reducedMotion = false
) {
  if (reducedMotion || typeof window === 'undefined') return;
  try {
    // Skip in headless jsdom environments without canvas 2D context
    const testCanvas = document.createElement('canvas');
    if (!testCanvas.getContext || !testCanvas.getContext('2d')) return;

    if (intensity === 'grand') {
      void confetti({
        particleCount: 80,
        angle: 60,
        spread: 65,
        origin: { x: 0.1, y: 0.65 },
        colors: CELEBRATION_COLORS,
      });
      void confetti({
        particleCount: 80,
        angle: 120,
        spread: 65,
        origin: { x: 0.9, y: 0.65 },
        colors: CELEBRATION_COLORS,
      });
    } else {
      void confetti({
        particleCount: 65,
        spread: 70,
        origin: { y: 0.62 },
        colors: CELEBRATION_COLORS,
      });
    }
  } catch {
    // Ignore canvas errors in non-browser environments
  }
}
