import { useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { AIUsageScene } from '../components/AIUsageScene';
import { Chapter1View } from '../components/Chapter1View';
import { ChapterView } from '../components/ChapterView';
import { Chapter3View } from '../components/Chapter3View';
import { Chapter4View } from '../components/Chapter4View';
import { Chapter5View } from '../components/Chapter5View';
import { Chapter6View } from '../components/Chapter6View';
import { CoverScene } from '../components/CoverScene';
import { EndScene } from '../components/EndScene';
import { HookVote } from '../components/HookVote';
import { PresentationShell } from '../components/PresentationShell';
import { QuizGame } from '../components/QuizGame';
import { TimelineOverview } from '../components/TimelineOverview';
import { C5_STEP } from '../data/chapters';
import { usePresentation } from '../hooks/usePresentation';

export function App() {
  const {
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
    selectedEventId,
    setSelectedEventId,
    isFullscreen,
    toggleFullscreen,
  } = usePresentation();

  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey ||
          document.querySelector('dialog[open], [role="dialog"]:not([aria-hidden="true"])')) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        nextScene();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prevScene();
      } else if (e.key === ' ') {
        const isInteractive =
          tag === 'button' ||
          tag === 'a' ||
          (target instanceof Element && Boolean(target.closest('button, a, [role="button"], [role="tab"]')));
        if (!isInteractive) {
          e.preventDefault();
          nextScene();
        }
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        void toggleFullscreen();
      } else if (e.key === 'Home') {
        e.preventDefault();
        setScene('cover');
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        setScene('timeline');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextScene, prevScene, setScene, toggleFullscreen]);

  return (
    <MotionConfig reducedMotion="user">
      <PresentationShell
        scene={scene}
        c1Slide={c1Slide}
        c3Slide={c3Slide}
        c4Slide={c4Slide}
        c5Step={c5Step}
        mode={mode}
        durationMode={durationMode}
        isFullscreen={isFullscreen}
        selectedEventId={selectedEventId}
        onSetScene={setScene}
        onPrev={prevScene}
        onNext={nextScene}
        onToggleMode={setMode}
        onToggleDuration={setDurationMode}
        onToggleFullscreen={() => void toggleFullscreen()}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={scene}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
            transition={{ duration: prefersReducedMotion ? 0.05 : 0.25 }}
            className="flex min-h-0 flex-1 flex-col"
          >
            {scene === 'cover' && (
              <CoverScene
                durationMode={durationMode}
                onStart={() => setScene('hook')}
                onJump={(s) => setScene(s)}
                onToggleFullscreen={() => void toggleFullscreen()}
              />
            )}
            {scene === 'hook' && (
              <HookVote durationMode={durationMode} onProceedToTimeline={() => setScene('timeline')} />
            )}
            {scene === 'timeline' && (
              <TimelineOverview
                selectedEventId={selectedEventId}
                mode={mode}
                onSelectEvent={setSelectedEventId}
                onOpenChapter={(ch, evId) => setScene(ch, evId)}
              />
            )}
            {scene === 'c1' && (
              <Chapter1View
                slideIndex={c1Slide}
                selectedEventId={selectedEventId}
                onSelectEvent={setSelectedEventId}
                onSelectSlide={setC1Slide}
                onGoChapter2={() => setScene('c2')}
                mode={mode}
              />
            )}
            {(scene === 'c2' || (scene === 'c4' && mode === 'research') || (scene === 'c6' && mode === 'research')) && (
              <ChapterView
                chapterId={scene}
                mode={mode}
                c2Topic={c2Topic}
                onSelectC2Topic={setC2Topic}
                selectedEventId={selectedEventId}
                onSelectEvent={(eventId) => setScene(scene, eventId)}
              />
            )}
            {scene === 'c3' && (
              <Chapter3View
                slideIndex={c3Slide}
                onSelectSlide={setC3Slide}
                mode={mode}
              />
            )}
            {scene === 'c4' && mode === 'presentation' && (
              <Chapter4View slideIndex={c4Slide} onSelectSlide={setC4Slide} />
            )}
            {scene === 'c5' && (
              mode === 'research' || c5Step === C5_STEP.overview ? (
                <ChapterView
                  chapterId="c5"
                  mode={mode}
                  c2Topic={c2Topic}
                  onSelectC2Topic={setC2Topic}
                  selectedEventId={selectedEventId}
                  onSelectEvent={mode === 'research'
                    ? (eventId) => setScene('c5', eventId)
                    : setSelectedEventId}
                />
              ) : (
                <Chapter5View
                  step={c5Step}
                  onSelectStep={(step) => setScene('c5', undefined, step)}
                />
              )
            )}
            {scene === 'game' && <QuizGame />}
            {scene === 'c6' && mode === 'presentation' && (
              <Chapter6View slide={c6Slide} onSelect={(slide) => setScene('c6', undefined, slide)} />
            )}
            {scene === 'ai' && <AIUsageScene />}
            {scene === 'end' && <EndScene onJump={(s) => setScene(s)} />}
          </motion.div>
        </AnimatePresence>
      </PresentationShell>
    </MotionConfig>
  );
}

export default App;
