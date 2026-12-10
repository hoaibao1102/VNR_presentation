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
}

function parseSlideParam(segments: string[], queryPart: string | undefined, maxSlide: number, fallback = 0): number {
  if (segments.length > 1 && !isNaN(Number(segments[1]))) {
    const num = parseInt(segments[1], 10);
    return num >= 1 && num <= maxSlide ? num - 1 : fallback;
  }
  if (queryPart) {
    const params = new URLSearchParams(queryPart);
    const s = params.get('slide');
    if (s && !isNaN(Number(s))) {
      const num = parseInt(s, 10);
      return num >= 1 && num <= maxSlide ? num - 1 : fallback;
    }
  }
  return fallback;
}

export function parseHash(hashStr: string): ParsedLocation {
  if (typeof window === 'undefined' || !hashStr) {
    return { scene: 'cover', c3Slide: 0 };
  }
  const clean = hashStr.replace(/^#\/?/, '');
  const [basePart, queryPart] = clean.split('?');
  const segments = basePart.split('/');
  const baseScene = segments[0];

  if (baseScene === 'c1') {
    const c1Slide = parseSlideParam(segments, queryPart, 5);
    return { scene: 'c1', c1Slide, c3Slide: 0 };
  }

  if (baseScene === 'c2') {
    const slide = segments[1] ?? new URLSearchParams(queryPart).get('slide');
    const c2Topic = CHAPTER_2_TOPIC_ORDER.find((_, index) => String(index + 1) === slide) ?? 'context';
    return { scene: 'c2', c2Topic, c3Slide: 0 };
  }

  if (baseScene === 'c5') {
    const slide = parseSlideParam(segments, queryPart, 3, -1) + 1;
    const independence = new URLSearchParams(queryPart).get('event') === 'independence';
    return { scene: 'c5', c3Slide: 0, c5Step: slide === C5_STEP.uprising && independence ? C5_STEP.independence : slide };
  }

  if (baseScene === 'c4') {
    return { scene: 'c4', c4Slide: parseSlideParam(segments, queryPart, 3), c3Slide: 0 };
  }

  let c3Slide = 0;
  if (baseScene === 'c3') {
    c3Slide = parseSlideParam(segments, queryPart, 3);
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
  if (scene === 'c4') {
    return slideIndex === 0 ? '#/c4' : `#/c4?slide=${slideIndex + 1}`;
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
  japan: 1,
  tw6: 3,
  tw7: 4,
};
const C3_SLIDE_DEFAULT_EVENTS = ['bacson', 'cuuquoc', 'army'];
const C4_SLIDE_DEFAULT_EVENTS = ['coup', 'directive', 'liberated'];
const C4_EVENT_TO_SLIDE: Record<string, number> = {
  coup: 0, directive: 1, bato: 2, military: 2, merge: 2, liberated: 2,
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

export function usePresentation() {
  const initial = parseHash(typeof window !== 'undefined' ? window.location.hash : '');
  const [scene, setSceneState] = useState<SceneId>(initial.scene);
  const [c1Slide, setC1SlideState] = useState<number>(initial.c1Slide ?? 0);
  const [c2Topic, setC2TopicState] = useState<Chapter2Topic>(initial.c2Topic ?? 'context');
  const [c3Slide, setC3SlideState] = useState<number>(initial.c3Slide);
  const [c4Slide, setC4SlideState] = useState<number>(initial.c4Slide ?? 0);
  const [c5Step, setC5Step] = useState(initial.c5Step ?? 0);
  const [mode, setMode] = useState<PresentationMode>('presentation');
  const [durationMode, setDurationMode] = useState<DurationMode>('25m');
  const [showNotes, setShowNotes] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string>(() => {
    if (initial.scene === 'c1') {
      return C1_SLIDE_DEFAULT_EVENTS[initial.c1Slide ?? 0] ?? 'ww2';
    }
    if (initial.c2Topic) return CHAPTER_2_TOPICS[initial.c2Topic].eventId;
    if (initial.scene === 'c3') {
      return C3_SLIDE_DEFAULT_EVENTS[initial.c3Slide] ?? 'army';
    }
    if (initial.scene === 'c4') {
      return C4_SLIDE_DEFAULT_EVENTS[initial.c4Slide ?? 0];
    }
    if (initial.scene === 'c5') {
      return C5_STEP_DEFAULT_EVENTS[initial.c5Step ?? 0];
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
      let nextC2Topic: Chapter2Topic | undefined;
      if (next === 'c1') {
        if (typeof targetSlide === 'number') {
          nextSlide = Math.max(0, Math.min(4, targetSlide));
        } else if (eventId && C1_EVENT_TO_SLIDE[eventId] !== undefined) {
          if (scene === 'c1' && eventId === 'ww2' && (c1Slide === 0 || c1Slide === 2 || c1Slide === 3)) {
            nextSlide = c1Slide;
          } else if (scene === 'c1' && eventId === 'japan' && (c1Slide === 1 || c1Slide === 4)) {
            nextSlide = c1Slide;
          } else {
            nextSlide = C1_EVENT_TO_SLIDE[eventId];
          }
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
        } else if (scene === 'c3') {
          // If already in c3 (e.g. clicking 1944 milestone again), keep active slide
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
      }

      if (typeof window !== 'undefined') {
        const targetHash = getTargetHash(next, nextSlide);
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, '', targetHash);
        }
      }

      if (next === 'c1') {
        if (eventId && EVENTS_MAP[eventId]) {
          setSelectedEventId(eventId);
        } else {
          setSelectedEventId(C1_SLIDE_DEFAULT_EVENTS[nextSlide] ?? 'ww2');
        }
      } else if (next === 'c3') {
        if (eventId && EVENTS_MAP[eventId]) {
          setSelectedEventId(eventId);
        } else {
          setSelectedEventId(C3_SLIDE_DEFAULT_EVENTS[nextSlide] ?? 'army');
        }
      } else if (nextC2Topic) {
        const chapterEvent = eventId && EVENTS_MAP[eventId]?.chapterId === 'c2' && getChapter2Topic(eventId) === nextC2Topic;
        setSelectedEventId(chapterEvent ? eventId : CHAPTER_2_TOPICS[nextC2Topic].eventId);
      } else if (next === 'c4') {
        setSelectedEventId(eventId && EVENTS_MAP[eventId] ? eventId : C4_SLIDE_DEFAULT_EVENTS[nextSlide]);
      } else if (next === 'c5') {
        setSelectedEventId(
          eventId && C5_EVENT_TO_STEP[eventId] === nextSlide
            ? eventId
            : C5_STEP_DEFAULT_EVENTS[nextSlide]
        );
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
    [c1Slide, c3Slide, c4Slide, c5Step, scene]
  );

  const setC2Topic = useCallback((topic: Chapter2Topic) => {
    setScene('c2', undefined, CHAPTER_2_TOPIC_ORDER.indexOf(topic));
  }, [setScene]);

  const setC1Slide = useCallback(
    (slide: number) => {
      const clamped = Math.max(0, Math.min(4, slide));
      setC1SlideState(clamped);
      if (scene !== 'c1') {
        setSceneState('c1');
      }
      setSelectedEventId(C1_SLIDE_DEFAULT_EVENTS[clamped] ?? 'ww2');

      if (typeof window !== 'undefined') {
        const targetHash = getTargetHash('c1', clamped);
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, '', targetHash);
        }
      }
    },
    [scene]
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

    const idx = SCENE_ORDER.indexOf(scene);
    if (idx < SCENE_ORDER.length - 1) {
      setScene(SCENE_ORDER[idx + 1]);
    }
  }, [c1Slide, c2Topic, c3Slide, c4Slide, c5Step, mode, scene, setC1Slide, setC2Topic, setC3Slide, setC4Slide, setScene]);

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

    if (scene === 'c6') {
      setScene('c5', undefined, C5_STEP.independence);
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
  }, [c1Slide, c2Topic, c3Slide, c4Slide, c5Step, mode, scene, setC1Slide, setC2Topic, setC3Slide, setC4Slide, setScene]);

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
      if (parsed.scene === 'c1') {
        setSelectedEventId(C1_SLIDE_DEFAULT_EVENTS[parsed.c1Slide ?? 0] ?? 'ww2');
      } else if (parsed.c2Topic) {
        setC2TopicState(parsed.c2Topic);
        setSelectedEventId(CHAPTER_2_TOPICS[parsed.c2Topic].eventId);
      } else if (parsed.scene === 'c3') {
        setSelectedEventId(C3_SLIDE_DEFAULT_EVENTS[parsed.c3Slide] ?? 'army');
      } else if (parsed.scene === 'c4') {
        setSelectedEventId(C4_SLIDE_DEFAULT_EVENTS[parsed.c4Slide ?? 0]);
      } else if (parsed.scene === 'c5') {
        setSelectedEventId(C5_STEP_DEFAULT_EVENTS[parsed.c5Step ?? 0]);
      } else if (CHAPTER_DEFAULT_EVENT[parsed.scene]) {
        setSelectedEventId(CHAPTER_DEFAULT_EVENT[parsed.scene]);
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
        const src = IMAGES_MAP[imgId]?.src;
        if (src) {
          const preload = new Image();
          preload.src = src;
        }
      });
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
