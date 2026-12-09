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

function readInitialScene(): SceneId {
  if (typeof window === 'undefined') return 'cover';
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (VALID_SCENES.has(hash)) {
    return hash as SceneId;
  }
  return 'cover';
}

const CHAPTER_DEFAULT_EVENT: Record<string, string> = {
  c1: 'ww2',
  c2: 'tw8',
  c3: 'army',
  c4: 'coup',
  c5: 'order',
  c6: 'independence',
};

export function usePresentation() {
  const [scene, setSceneState] = useState<SceneId>(readInitialScene);
  const [mode, setMode] = useState<PresentationMode>('presentation');
  const [durationMode, setDurationMode] = useState<DurationMode>('25m');
  const [showNotes, setShowNotes] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string>('ww2');
  const [visitedChapters, setVisitedChapters] = useState<Set<string>>(() => {
    const initial = readInitialScene();
    return initial.startsWith('c') ? new Set([initial]) : new Set();
  });
  const [isFullscreen, setIsFullscreen] = useState(false);

  const setScene = useCallback((next: SceneId, eventId?: string) => {
    setSceneState(next);
    if (typeof window !== 'undefined') {
      const targetHash = `#/${next}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
    }

    if (eventId && EVENTS_MAP[eventId]) {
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
  }, []);

  const nextScene = useCallback(() => {
    if (scene === 'c5' && selectedEventId !== 'independence') {
      setSelectedEventId('independence');
      return;
    }
    const idx = SCENE_ORDER.indexOf(scene);
    if (idx < SCENE_ORDER.length - 1) {
      setScene(SCENE_ORDER[idx + 1]);
    }
  }, [scene, selectedEventId, setScene]);

  const prevScene = useCallback(() => {
    if (scene === 'c5' && selectedEventId === 'independence') {
      setSelectedEventId('order');
      return;
    }
    const idx = SCENE_ORDER.indexOf(scene);
    if (idx > 0) {
      setScene(SCENE_ORDER[idx - 1]);
    }
  }, [scene, selectedEventId, setScene]);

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
    const onHashChange = () => {
      const next = readInitialScene();
      setSceneState(next);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('hashchange', onHashChange);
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
