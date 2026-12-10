import { useCallback, useEffect, useState } from 'react';
import { CHAPTER_2_TOPIC_ORDER, CHAPTER_2_TOPICS, getChapter2Topic, type Chapter2Topic } from '../data/chapter2';
import { C5_STEP, CHAPTERS_MAP } from '../data/chapters';
import { EVENTS_MAP } from '../data/events';
import { IMAGES_MAP } from '../data/images';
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
  c4Slide?: number;
  c1Slide?: number;
  c2Topic?: Chapter2Topic;
  c5Step?: number;
  c6Slide?: number;
}

function parseSlideParam(segments: string[], queryPart: string | undefined, maxSlide: number, fallback = 0): number {
  const raw = segments[1] ?? new URLSearchParams(queryPart).get('slide') ?? '';
  const num = /^\d+$/.test(raw) ? Number(raw) : 0;
  return num >= 1 && num <= maxSlide ? num - 1 : fallback;
}

export function parseHash(hashStr: string): ParsedLocation {
  if (typeof window === 'undefined' || !hashStr) {
    return { scene: 'cover', c3Slide: 0 };
  }
  const clean = hashStr.replace(/^#\/?/, '');
  const [basePart, queryPart] = clean.split('?');
  const segments = basePart.split('/');
  const baseScene = segments[0];
  const params = new URLSearchParams(queryPart);
  const eventId = params.get('event') ?? '';
  const eventStep = (mapping: Record<string, number>, fallback = 0) =>
    Object.hasOwn(mapping, eventId) ? mapping[eventId] : fallback;

  if (baseScene === 'c1') {
    const c1Slide = parseSlideParam(segments, queryPart, 5, eventStep(C1_EVENT_TO_SLIDE));
    return { scene: 'c1', c1Slide, c3Slide: 0 };
  }

  if (baseScene === 'c2') {
    const slide = segments[1] ?? params.get('slide');
    const c2Topic = CHAPTER_2_TOPIC_ORDER.find((_, index) => String(index + 1) === slide) ?? getChapter2Topic(eventId);
    return { scene: 'c2', c2Topic, c3Slide: 0 };
  }

  if (baseScene === 'c5') {
    const slide = parseSlideParam(segments, queryPart, 3, eventStep(C5_EVENT_TO_STEP) - 1) + 1;
    const independence = eventId === 'independence';
    return { scene: 'c5', c3Slide: 0, c5Step: slide === C5_STEP.uprising && independence ? C5_STEP.independence : slide };
  }

  if (baseScene === 'c4') {
    return { scene: 'c4', c4Slide: parseSlideParam(segments, queryPart, 3, eventStep(C4_EVENT_TO_SLIDE)), c3Slide: 0 };
  }
  if (baseScene === 'c6') {
    return { scene: 'c6', c6Slide: parseSlideParam(segments, queryPart, 3), c3Slide: 0 };
  }

  let c3Slide = 0;
  if (baseScene === 'c3') {
    c3Slide = parseSlideParam(segments, queryPart, 3, eventStep(C3_EVENT_TO_SLIDE));
  }

  if (VALID_SCENES.has(baseScene)) {
    return { scene: baseScene as SceneId, c3Slide };
  }
  return { scene: 'cover', c3Slide: 0 };
}

export function getTargetHash(scene: SceneId, slideIndex = 0): string {
  if (scene === 'c1') {
    return slideIndex === 0 ? '#/c1' : `#/c1?slide=${slideIndex + 1}`;
  }
  if (scene === 'c2') {
    return slideIndex === 0 ? '#/c2' : `#/c2?slide=${slideIndex + 1}`;
  }
  if (scene === 'c3') {
    return slideIndex === 0 ? '#/c3' : `#/c3?slide=${slideIndex + 1}`;
  }
  if (scene === 'c4' || scene === 'c6') {
    return slideIndex === 0 ? `#/${scene}` : `#/${scene}?slide=${slideIndex + 1}`;
  }
  if (scene === 'c5') {
    if (slideIndex === C5_STEP.overview) return '#/c5';
    if (slideIndex === C5_STEP.independence) return '#/c5?slide=3&event=independence';
    return `#/c5?slide=${slideIndex}`;
  }
  return `#/${scene}`;
}

const CHAPTER_DEFAULT_EVENT: Record<string, string> = {
  c1: 'ww2',
  c3: 'army',
  c4: 'coup',
  c6: 'independence',
};

const C1_SLIDE_DEFAULT_EVENTS = ['ww2', 'japan', 'tw6', 'tw6', 'tw7'];
const C1_EVENT_TO_SLIDE: Record<string, number> = {
  ww2: 0,
  france: 0,
  japan: 0,
  tw6: 3,
  tw7: 4,
};
const C3_SLIDE_DEFAULT_EVENTS = ['bacson', 'cuuquoc', 'army'];
const C3_EVENT_TO_SLIDE: Record<string, number> = {
  bacson: 0, namky: 0, doluong: 0, cuuquoc: 1, culture: 1, army: 2,
};
const C4_SLIDE_DEFAULT_EVENTS = ['coup', 'directive', 'liberated'];
const C4_EVENT_TO_SLIDE: Record<string, number> = {
  coup: 0, directive: 0, bato: 2, military: 2, merge: 2, liberated: 2,
};
const C5_STEP_DEFAULT_EVENTS = ['order', 'surrender', 'order', 'hanoi', 'independence'];
const C5_EVENT_TO_STEP: Record<string, number> = {
  surrender: C5_STEP.opportunity,
  order: C5_STEP.tanTrao,
  conference: C5_STEP.tanTrao,
  congress: C5_STEP.tanTrao,
  provinces: C5_STEP.uprising,
  hanoi: C5_STEP.uprising,
  hue: C5_STEP.uprising,
  saigon: C5_STEP.uprising,
  victory: C5_STEP.uprising,
  abdication: C5_STEP.uprising,
  independence: C5_STEP.independence,
};

function defaultEvent(scene: SceneId, slide = 0) {
  switch (scene) {
    case 'c1': return C1_SLIDE_DEFAULT_EVENTS[slide];
    case 'c2': return CHAPTER_2_TOPICS[CHAPTER_2_TOPIC_ORDER[slide]].eventId;
    case 'c3': return C3_SLIDE_DEFAULT_EVENTS[slide];
    case 'c4': return C4_SLIDE_DEFAULT_EVENTS[slide];
    case 'c5': return C5_STEP_DEFAULT_EVENTS[slide];
    default: return CHAPTER_DEFAULT_EVENT[scene] ?? 'ww2';
  }
}

function locationEvent(hash: string, route: ParsedLocation) {
  const id = new URLSearchParams(hash.split('?')[1]).get('event');
  if (id && Object.hasOwn(EVENTS_MAP, id) && (route.scene === 'timeline' || EVENTS_MAP[id].chapterId === route.scene)) {
    return id;
  }
  return defaultEvent(route.scene, route.c1Slide ?? route.c4Slide ?? route.c5Step ??
    (route.c2Topic ? CHAPTER_2_TOPIC_ORDER.indexOf(route.c2Topic) : route.c3Slide));
}

function writeLocation(hash: string, eventId: string, defaultId: string) {
  const target = eventId === defaultId ? hash : `${hash}${hash.includes('?') ? '&' : '?'}event=${encodeURIComponent(eventId)}`;
  if (window.location.hash !== target) window.history.pushState(null, '', target);
}

export function usePresentation() {
  const initial = parseHash(typeof window !== 'undefined' ? window.location.hash : '');
  const [scene, setSceneState] = useState<SceneId>(initial.scene);
  const [c1Slide, setC1SlideState] = useState<number>(initial.c1Slide ?? 0);
  const [c2Topic, setC2TopicState] = useState<Chapter2Topic>(initial.c2Topic ?? 'context');
  const [c3Slide, setC3SlideState] = useState<number>(initial.c3Slide);
  const [c4Slide, setC4SlideState] = useState<number>(initial.c4Slide ?? 0);
  const [c5Step, setC5Step] = useState(initial.c5Step ?? 0);
  const [c6Slide, setC6Slide] = useState(initial.c6Slide ?? 0);
  const [mode, setMode] = useState<PresentationMode>('presentation');
  const [durationMode, setDurationMode] = useState<DurationMode>('25m');
  const [showNotes, setShowNotes] = useState(false);
  const [selectedEventId, setSelectedEventState] = useState(() => locationEvent(globalThis.location?.hash ?? '', initial));
  const [visitedChapters, setVisitedChapters] = useState<Set<string>>(() => {
    return initial.scene.startsWith('c') ? new Set([initial.scene]) : new Set();
  });
  const [isFullscreen, setIsFullscreen] = useState(false);

  const setScene = useCallback(
    (next: SceneId, eventId?: string, targetSlide?: number) => {
      setSceneState(next);

      let nextSlide = 0;
      let nextC2Topic: Chapter2Topic | undefined;
      if (next === 'c1') {
        if (typeof targetSlide === 'number') {
          nextSlide = Math.max(0, Math.min(4, targetSlide));
        } else if (eventId && Object.hasOwn(C1_EVENT_TO_SLIDE, eventId)) {
          nextSlide = C1_EVENT_TO_SLIDE[eventId];
        } else if (scene === 'c1') {
          nextSlide = c1Slide;
        } else {
          nextSlide = 0;
        }
        setC1SlideState(nextSlide);
      } else if (next === 'c2') {
        nextC2Topic = targetSlide === undefined
          ? getChapter2Topic(eventId ?? '')
          : CHAPTER_2_TOPIC_ORDER[targetSlide] ?? 'context';
        nextSlide = CHAPTER_2_TOPIC_ORDER.indexOf(nextC2Topic);
        setC2TopicState(nextC2Topic);
      } else if (next === 'c3') {
        if (typeof targetSlide === 'number') {
          nextSlide = Math.max(0, Math.min(2, targetSlide));
        } else if (eventId && Object.hasOwn(C3_EVENT_TO_SLIDE, eventId)) {
          nextSlide = C3_EVENT_TO_SLIDE[eventId];
        } else if (scene === 'c3') {
          nextSlide = c3Slide;
        } else {
          // Coming from another chapter into c3 defaults to Slide 1/3 (index 0)
          nextSlide = 0;
        }
        setC3SlideState(nextSlide);
      } else if (next === 'c4') {
        nextSlide = typeof targetSlide === 'number'
          ? Math.max(0, Math.min(2, targetSlide))
          : eventId && C4_EVENT_TO_SLIDE[eventId] !== undefined
            ? C4_EVENT_TO_SLIDE[eventId]
            : scene === 'c4' ? c4Slide : 0;
        setC4SlideState(nextSlide);
      } else if (next === 'c5') {
        nextSlide = typeof targetSlide === 'number'
          ? Math.max(C5_STEP.overview, Math.min(C5_STEP.independence, targetSlide))
          : C5_EVENT_TO_STEP[eventId ?? ''] ?? (scene === 'c5' ? c5Step : 0);
        setC5Step(nextSlide);
      } else if (next === 'c6') {
        nextSlide = Math.max(0, Math.min(2, targetSlide ?? 0));
        setC6Slide(nextSlide);
      }

      const defaultId = defaultEvent(next, nextSlide);
      const requestedEvent = next === 'timeline' ? eventId ?? selectedEventId : eventId;
      const activeId = requestedEvent && Object.hasOwn(EVENTS_MAP, requestedEvent) &&
        (next === 'timeline' || EVENTS_MAP[requestedEvent].chapterId === next) ? requestedEvent : defaultId;
      setSelectedEventState(activeId);
      writeLocation(getTargetHash(next, nextSlide), activeId, defaultId);

      if (CHAPTERS_MAP[next]) {
        setVisitedChapters((prev) => {
          if (prev.has(next)) return prev;
          const copy = new Set(prev);
          copy.add(next);
          return copy;
        });
      }
    },
    [c1Slide, c3Slide, c4Slide, c5Step, scene, selectedEventId]
  );

  const setSelectedEventId = useCallback((eventId: string) => {
    if (scene === 'timeline') setScene('timeline', eventId);
    else if (scene === 'c1') setScene('c1', eventId, c1Slide);
    else if (scene === 'c5') setScene('c5', eventId, c5Step);
    else setScene(scene, eventId);
  }, [c1Slide, c5Step, scene, setScene]);

  const setC2Topic = useCallback((topic: Chapter2Topic) => {
    setScene('c2', undefined, CHAPTER_2_TOPIC_ORDER.indexOf(topic));
  }, [setScene]);

  const setC1Slide = useCallback((slide: number) => setScene('c1', undefined, slide), [setScene]);
  const setC3Slide = useCallback((slide: number) => setScene('c3', undefined, slide), [setScene]);

  const setC4Slide = useCallback((slide: number) => {
    setScene('c4', undefined, slide);
  }, [setScene]);

  const nextScene = useCallback(() => {
    // Entering Chapter 1 from Timeline -> Slide 1/5
    if (scene === 'timeline') {
      setScene('c1', undefined, 0);
      return;
    }

    // Inside Chapter 1 multi-slide navigation
    if (scene === 'c1') {
      if (c1Slide < 4) {
        setC1Slide(c1Slide + 1);
        return;
      }
      // Finished Slide 5/5 -> advance to Chapter 2
      setScene('c2');
      return;
    }

    if (scene === 'c2') {
      const nextTopic = CHAPTER_2_TOPIC_ORDER[CHAPTER_2_TOPIC_ORDER.indexOf(c2Topic) + 1];
      if (mode === 'presentation' && nextTopic) {
        setC2Topic(nextTopic);
      } else {
        setScene('c3', undefined, 0);
      }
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

    if (scene === 'c4') {
      if (c4Slide < 2) setC4Slide(c4Slide + 1);
      else setScene('c5');
      return;
    }

    if (scene === 'c5' && c5Step < C5_STEP.independence) {
      setScene('c5', undefined, c5Step + 1);
      return;
    }
    if (scene === 'c6' && c6Slide < 2) {
      setScene('c6', undefined, c6Slide + 1);
      return;
    }

    const idx = SCENE_ORDER.indexOf(scene);
    if (idx < SCENE_ORDER.length - 1) {
      setScene(SCENE_ORDER[idx + 1]);
    }
  }, [c1Slide, c2Topic, c3Slide, c4Slide, c5Step, c6Slide, mode, scene, setC1Slide, setC2Topic, setC3Slide, setC4Slide, setScene]);

  const prevScene = useCallback(() => {
    if (scene === 'c2') {
      const previousTopic = CHAPTER_2_TOPIC_ORDER[CHAPTER_2_TOPIC_ORDER.indexOf(c2Topic) - 1];
      if (mode === 'presentation' && previousTopic) {
        setC2Topic(previousTopic);
      } else {
        setScene('c1', undefined, 4);
      }
      return;
    }

    // Inside Chapter 1 reverse multi-slide navigation
    if (scene === 'c1') {
      if (c1Slide > 0) {
        setC1Slide(c1Slide - 1);
        return;
      }
      // Backward from Slide 1/5 -> return to Timeline
      setScene('timeline');
      return;
    }

    // Navigating backward from Chapter 4 -> enter Chapter 3 at Slide 3/3
    if (scene === 'c4') {
      if (c4Slide > 0) setC4Slide(c4Slide - 1);
      else setScene('c3', undefined, 2);
      return;
    }

    // Inside Chapter 3 reverse multi-slide navigation
    if (scene === 'c3') {
      if (c3Slide > 0) {
        setC3Slide(c3Slide - 1);
        return;
      }
      // Backward from Slide 1/3 -> return to Chapter 2
      setC2Topic(mode === 'presentation' ? 'conclusion' : 'context');
      return;
    }

    if (scene === 'game') {
      setScene('c6', undefined, 2);
      return;
    }
    if (scene === 'c6') {
      if (c6Slide > 0) setScene('c6', undefined, c6Slide - 1);
      else setScene('c5', undefined, C5_STEP.independence);
      return;
    }

    if (scene === 'c5' && c5Step > C5_STEP.overview) {
      setScene('c5', undefined, c5Step - 1);
      return;
    }
    if (scene === 'c5') {
      setScene('c4', undefined, 2);
      return;
    }

    const idx = SCENE_ORDER.indexOf(scene);
    if (idx > 0) {
      setScene(SCENE_ORDER[idx - 1]);
    }
  }, [c1Slide, c2Topic, c3Slide, c4Slide, c5Step, c6Slide, mode, scene, setC1Slide, setC2Topic, setC3Slide, setC4Slide, setScene]);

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
      setC1SlideState(parsed.c1Slide ?? 0);
      setC3SlideState(parsed.c3Slide);
      setC4SlideState(parsed.c4Slide ?? 0);
      setC5Step(parsed.c5Step ?? 0);
      setC6Slide(parsed.c6Slide ?? 0);
      setC2TopicState(parsed.c2Topic ?? 'context');
      setSelectedEventState(locationEvent(window.location.hash, parsed));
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

  // Warm local image URLs for the active and next scene; never depend on source sites.
  useEffect(() => {
    const upcoming = SCENE_ORDER[SCENE_ORDER.indexOf(scene) + 1];
    const sceneImages = (id: SceneId | undefined) => {
      if (!id) return [];
      const chapter = CHAPTERS_MAP[id];
      return [
        ...(chapter?.imageIds ?? []),
        ...(chapter?.eventIds.flatMap((eventId) => EVENTS_MAP[eventId]?.imageIds ?? []) ?? []),
        ...(id === 'c2' ? Object.values(CHAPTER_2_TOPICS).flatMap((topic) => topic.imageIds) : []),
        ...(id === 'c3' ? ['bacson-1940', 'namky-1940', 'doluong-1941', 'vnttgpq-doc1'] : []),
      ];
    };
    const ids = new Set([...sceneImages(scene), ...sceneImages(upcoming)]);
    for (const id of ids) {
      const src = IMAGES_MAP[id]?.src;
      if (src) new Image().src = src;
    }
  }, [scene]);

  return {
    scene,
    c1Slide,
    setC1Slide,
    c2Topic,
    setC2Topic,
    c3Slide,
    setC3Slide,
    c4Slide,
    setC4Slide,
    c5Step,
    c6Slide,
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
