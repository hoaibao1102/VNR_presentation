import '@testing-library/jest-dom/vitest';

// Mock IntersectionObserver and matchMedia for jsdom
if (typeof window !== 'undefined' && !window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: query === '(prefers-reduced-motion)',
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

// Confetti is visual only, and jsdom has no canvas rendering engine.
vi.mock('canvas-confetti', () => ({ default: vi.fn() }));
