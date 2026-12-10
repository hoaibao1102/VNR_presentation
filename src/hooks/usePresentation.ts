import { useCallback, useEffect, useState } from 'react';
import { CHAPTERS_MAP } from '../data/chapters';
import { EVENTS_MAP } from '../data/events';
import type { DurationMode, PresentationMode, SceneId } from '../types/presentation';

export const SCENE_ORDER: SceneId[] = [
  'cover',
  'hook',
  'timeline',
  'c1',
  'c2',
  'c3',
  'c4',
  'c5',
  'c6',
  'game',
  'ai',
  'end',
];

const VALID_SCENES = new Set<string>(SCENE_ORDER);

export interface ParsedLocation {
  scene: SceneId;
  c3Slide: number;
}

export function parseHash(hashStr: string): ParsedLocation {
  if (typeof window === 'undefined' || !hashStr) {
    return { scene: 'cover', c3Slide: 0 };
  }
  const clean = hashStr.replace(/^#\/?/, '');
  const [basePart, queryPart] = clean.split('?');
  const segments = basePart.split('/');
  const baseScene = segments[0];

  let c3Slide = 0;
  if (baseScene === 'c3') {
    if (segments.length > 1 && !isNaN(Number(segments[1]))) {
      const num = parseInt(segments[1], 10);
      c3Slide = num >= 1 && num <= 3 ? num - 1 : 0;
    } else if (queryPart) {
      const params = new URLSearchParams(queryPart);
      const s = params.get('slide');
      if (s && !isNaN(Number(s))) {
        const num = parseInt(s, 10);
        c3Slide = num >= 1 && num <= 3 ? num - 1 : 0;
      }
    }
  }

  if (VALID_SCENES.has(baseScene)) {
    return { scene: baseScene as SceneId, c3Slide };
  }
  return { scene: 'cover', c3Slide: 0 };
}

export function getTargetHash(scene: SceneId, c3Slide = 0): string {
  if (scene === 'c3') {
    return c3Slide === 0 ? '#/c3' : `#/c3?slide=${c3Slide + 1}`;
  }
  return `#/${scene}`;
}

const CHAPTER_DEFAULT_EVENT: Record<string, string> = {
  c1: 'ww2',
  c2: 'tw8',
  c3: 'army',
  c4: 'coup',
  c5: 'order',
  c6: 'independence',
};

const C3_SLIDE_DEFAULT_EVENTS = ['bacson', 'cuuquoc', 'army'];

export function usePresentation() {
  const initial = parseHash(typeof window !== 'undefined' ? window.location.hash : '');
  const [scene, setSceneState] = useState<SceneId>(initial.scene);
  const [c3Slide, setC3SlideState] = useState<number>(initial.c3Slide);
  const [mode, setMode] = useState<PresentationMode>('presentation');
  const [durationMode, setDurationMode] = useState<DurationMode>('25m');
  const [showNotes, setShowNotes] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string>(() => {
    if (initial.scene === 'c3') {
      return C3_SLIDE_DEFAULT_EVENTS[initial.c3Slide] ?? 'army';
    }
    return CHAPTER_DEFAULT_EVENT[initial.scene] ?? 'ww2';
  });
  const [visitedChapters, setVisitedChapters] = useState<Set<string>>(() => {
    return initial.scene.startsWith('c') ? new Set([initial.scene]) : new Set();
  });
  const [isFullscreen, setIsFullscreen] = useState(false);

  const setScene = useCallback(
    (next: SceneId, eventId?: string, targetSlide?: number) => {
      setSceneState(next);

      let nextSlide = 0;
      if (next === 'c3') {
        if (typeof targetSlide === 'number') {
          nextSlide = Math.max(0, Math.min(2, targetSlide));
        } else if (scene === 'c3') {
          // If already in c3 (e.g. clicking 1944 milestone again), keep active slide
          nextSlide = c3Slide;
        } else {
          // Coming from another chapter into c3 defaults to Slide 1/3 (index 0)
          nextSlide = 0;
        }
        setC3SlideState(nextSlide);
      }

      if (typeof window !== 'undefined') {
        const targetHash = getTargetHash(next, nextSlide);
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, '', targetHash);
        }
      }

      if (next === 'c3') {
        if (eventId && EVENTS_MAP[eventId]) {
          setSelectedEventId(eventId);
        } else {
          setSelectedEventId(C3_SLIDE_DEFAULT_EVENTS[nextSlide] ?? 'army');
        }
      } else if (eventId && EVENTS_MAP[eventId]) {
        setSelectedEventId(eventId);
      } else if (CHAPTER_DEFAULT_EVENT[next]) {
        setSelectedEventId(CHAPTER_DEFAULT_EVENT[next]);
      } else if (next.startsWith('c') && CHAPTERS_MAP[next]) {
        const ch = CHAPTERS_MAP[next];
        if (ch.eventIds.length > 0) {
          setSelectedEventId(ch.eventIds[0]);
        }
      }

      if (next.startsWith('c')) {
        setVisitedChapters((prev) => {
          if (prev.has(next)) return prev;
          const copy = new Set(prev);
          copy.add(next);
          return copy;
        });
      }
    },
    [c3Slide, scene]
  );

  const setC3Slide = useCallback(
    (slide: number) => {
      const clamped = Math.max(0, Math.min(2, slide));
      setC3SlideState(clamped);
      if (scene !== 'c3') {
        setSceneState('c3');
      }
      setSelectedEventId(C3_SLIDE_DEFAULT_EVENTS[clamped] ?? 'army');

      if (typeof window !== 'undefined') {
        const targetHash = getTargetHash('c3', clamped);
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, '', targetHash);
        }
      }
    },
    [scene]
  );

  const nextScene = useCallback(() => {
    // Entering Chapter 3 from Chapter 2 -> Slide 1/3
    if (scene === 'c2') {
      setScene('c3', undefined, 0);
      return;
    }

    // Inside Chapter 3 multi-slide navigation
    if (scene === 'c3') {
      if (c3Slide < 2) {
        setC3Slide(c3Slide + 1);
        return;
      }
      // Finished Slide 3/3 -> advance to Chapter 4
      setScene('c4');
      return;
    }

    // Chapter 5 milestone step
    if (scene === 'c5' && selectedEventId !== 'independence') {
      setSelectedEventId('independence');
      return;
    }

    const idx = SCENE_ORDER.indexOf(scene);
    if (idx < SCENE_ORDER.length - 1) {
      setScene(SCENE_ORDER[idx + 1]);
    }
  }, [c3Slide, scene, selectedEventId, setC3Slide, setScene]);

  const prevScene = useCallback(() => {
    // Navigating backward from Chapter 4 -> enter Chapter 3 at Slide 3/3
    if (scene === 'c4') {
      setScene('c3', undefined, 2);
      return;
    }

    // Inside Chapter 3 reverse multi-slide navigation
    if (scene === 'c3') {
      if (c3Slide > 0) {
        setC3Slide(c3Slide - 1);
        return;
      }
      // Backward from Slide 1/3 -> return to Chapter 2
      setScene('c2');
      return;
    }

    // Chapter 5 reverse step
    if (scene === 'c5' && selectedEventId === 'independence') {
      setSelectedEventId('order');
      return;
    }

    const idx = SCENE_ORDER.indexOf(scene);
    if (idx > 0) {
      setScene(SCENE_ORDER[idx - 1]);
    }
  }, [c3Slide, scene, selectedEventId, setC3Slide, setScene]);

  const toggleFullscreen = useCallback(async () => {
    if (typeof document === 'undefined') return;
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Browser may block fullscreen if not triggered by user gesture
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    const onNavChange = () => {
      const parsed = parseHash(window.location.hash);
      setSceneState(parsed.scene);
      setC3SlideState(parsed.c3Slide);
      if (parsed.scene === 'c3') {
        setSelectedEventId(C3_SLIDE_DEFAULT_EVENTS[parsed.c3Slide] ?? 'army');
      }
    };

    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('hashchange', onNavChange);
    window.addEventListener('popstate', onNavChange);

    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('hashchange', onNavChange);
      window.removeEventListener('popstate', onNavChange);
    };
  }, []);

  // Preload next chapter's images for smooth offline/projector transitions
  useEffect(() => {
    const idx = SCENE_ORDER.indexOf(scene);
    const upcoming = SCENE_ORDER[idx + 1];
    if (upcoming && CHAPTERS_MAP[upcoming]) {
      const ch = CHAPTERS_MAP[upcoming];
      ch.imageIds.forEach((imgId) => {
        const preload = new Image();
        preload.src = `/assets/history/${imgId}.jpg`;
      });
    }
  }, [scene]);

  return {
    scene,
    c3Slide,
    setC3Slide,
    setScene,
    nextScene,
    prevScene,
    mode,
    setMode,
    durationMode,
    setDurationMode,
    showNotes,
    setShowNotes,
    selectedEventId,
    setSelectedEventId,
    visitedChapters,
    isFullscreen,
    toggleFullscreen,
  };
}
