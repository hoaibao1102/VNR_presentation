import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Gamepad2,
  Home,
  Maximize,
  Minimize,
  MonitorPlay,
  Map,
  Cpu,
} from 'lucide-react';
import { C5_STEP, CHAPTERS_MAP } from '../data/chapters';
import { SCENE_ORDER } from '../hooks/usePresentation';
import type { DurationMode, PresentationMode, SceneId } from '../types/presentation';
import { TimelineBar } from './Timeline';

interface PresentationShellProps {
  scene: SceneId;
  c1Slide?: number;
  c3Slide?: number;
  c4Slide?: number;
  c5Step?: number;
  mode: PresentationMode;
  durationMode: DurationMode;
  isFullscreen: boolean;
  selectedEventId: string;
  onSetScene: (scene: SceneId, eventId?: string, targetSlide?: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleMode: (mode: PresentationMode) => void;
  onToggleDuration: (dur: DurationMode) => void;
  onToggleFullscreen: () => void;
  children: ReactNode;
}

const SCENE_TITLES: Record<SceneId, string> = {
  cover: 'Trang bìa',
  hook: 'Hook mở đầu · 1939',
  timeline: 'Toàn cảnh Timeline 1939–1945',
  c1: 'Chapter 1 · Bối cảnh & chuyển hướng',
  c2: 'Chapter 2 · TW VIII & Việt Minh',
  c3: 'Chapter 3 · Chuẩn bị lực lượng',
  c4: 'Chapter 4 · Cao trào kháng Nhật',
  c5: 'Chapter 5 · Tổng khởi nghĩa Tháng Tám',
  c6: 'Chapter 6 · Ý nghĩa, bài học & liên hệ',
  game: 'Game · Giải mã lịch sử',
  ai: 'AI Usage & Nguồn tư liệu',
  end: 'Cảm ơn & Kết luận',
};

export function PresentationShell({
  scene,
  c1Slide = 0,
  c3Slide = 0,
  c4Slide = 0,
  c5Step = 0,
  mode,
  durationMode,
  isFullscreen,
  selectedEventId,
  onSetScene,
  onPrev,
  onNext,
  onToggleMode,
  onToggleDuration,
  onToggleFullscreen,
  children,
}: PresentationShellProps) {
  const currentChapter = scene.startsWith('c') ? CHAPTERS_MAP[scene] : undefined;
  const sceneIndex = SCENE_ORDER.indexOf(scene);
  const canPrev = sceneIndex > 0;
  const canNext = sceneIndex < SCENE_ORDER.length - 1;

  const isCover = scene === 'cover';
  const showTopTimeline =
    scene === 'c1' ||
    scene === 'c2' ||
    scene === 'c3' ||
    scene === 'c4' ||
    scene === 'c5';

  // Proportional stage scaling on desktop so laptop (1366x768) and external monitor (1920x1080)
  // render the exact same layout proportions without squishing images or wrapping text differently.
  const stageHostRef = useRef<HTMLDivElement>(null);
  const [stageScale, setStageScale] = useState<number>(1);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
  );

  const DESIGN_W = 1560;
  const DESIGN_H = showTopTimeline ? 740 : 800;

  useEffect(() => {
    const updateScale = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      const host = stageHostRef.current;
      if (!desktop || !host || host.clientWidth === 0 || host.clientHeight === 0) {
        setStageScale(1);
        return;
      }
      const padX = 16;
      const padY = 12;
      const s = Math.min(
        (host.clientWidth - padX) / DESIGN_W,
        (host.clientHeight - padY) / DESIGN_H
      );
      setStageScale(Math.max(0.5, Math.min(1.35, s)));
    };

    updateScale();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && stageHostRef.current) {
      ro = new ResizeObserver(updateScale);
      ro.observe(stageHostRef.current);
    }
    window.addEventListener('resize', updateScale);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [DESIGN_H]);

  return (
    <div className="doc-vignette flex min-h-screen flex-col bg-[#171613] text-[#F2E4C9] lg:h-screen lg:overflow-hidden">
      {/* Topbar */}
      <header className="shrink-0 border-b border-[#524838]/80 bg-[#171613]/95 px-4 py-2 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-[1800px] flex-wrap items-center justify-between gap-2">
          {/* Left: Scene + Presenter + Chapter Progress */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onSetScene('cover')}
              title="Về trang bìa (Phím Home)"
              aria-label="Về trang bìa"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-[#524838] bg-[#24211C] text-[#D8B779] transition hover:border-[#D8B779]"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif-heading text-sm font-semibold text-[#F2E4C9] sm:text-base">
                  {SCENE_TITLES[scene]}
                </span>
                {currentChapter && (
                  <span className="rounded border border-[#D8B779]/40 bg-[#D8B779]/10 px-1.5 py-0.5 font-mono text-xs font-medium text-[#D8B779]">
                    {currentChapter.number}/6
                  </span>
                )}
                {scene === 'c1' && (
                  <span className="rounded border border-[#A83B32]/50 bg-[#A83B32]/15 px-1.5 py-0.5 font-mono text-xs font-bold text-[#F2E4C9]">
                    Slide 0{c1Slide + 1}/05
                  </span>
                )}
                {scene === 'c4' && (
                  <span className="rounded border border-[#A83B32]/50 bg-[#A83B32]/15 px-1.5 py-0.5 font-mono text-xs font-bold text-[#F2E4C9]">
                    Slide 0{c4Slide + 1}/03
                  </span>
                )}
                {scene === 'c3' && (
                  <span className="rounded border border-[#A83B32]/50 bg-[#A83B32]/15 px-1.5 py-0.5 font-mono text-xs font-bold text-[#F2E4C9]">
                    Slide 0{c3Slide + 1}/03
                  </span>
                )}
              </div>
              {currentChapter ? (
                <p className="text-xs text-[#BFB299]">
                  Trình bày: <span className="text-[#F2E4C9]">{currentChapter.presenter}</span> ·{' '}
                  {currentChapter.studentId} ·{' '}
                  <span className="font-mono text-[#D8B779]">
                    {scene === 'c2' ? '5–7 phút' : durationMode === '25m' ? '3:20' : '5:00'}
                  </span>
                </p>
              ) : (
                <p className="text-xs text-[#BFB299]">
                  VNR202 · Nhóm 1 · Chương 1 (1939–1945)
                </p>
              )}
            </div>
          </div>

          {/* Right: Controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            {/* Quick Scene Pills */}
            <div className="hidden items-center gap-1 lg:flex">
              <button
                type="button"
                onClick={() => onSetScene('timeline')}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs transition ${
                  scene === 'timeline'
                    ? 'border-[#D8B779] bg-[#D8B779]/15 text-[#D8B779]'
                    : 'border-[#524838] bg-[#24211C] text-[#BFB299] hover:text-[#F2E4C9]'
                }`}
              >
                <Map className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Timeline</span>
              </button>
              <button
                type="button"
                onClick={() => onSetScene('game')}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs transition ${
                  scene === 'game'
                    ? 'border-[#D8B779] bg-[#D8B779]/15 text-[#D8B779]'
                    : 'border-[#524838] bg-[#24211C] text-[#BFB299] hover:text-[#F2E4C9]'
                }`}
              >
                <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Game</span>
              </button>
              <button
                type="button"
                onClick={() => onSetScene('ai')}
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs transition ${
                  scene === 'ai'
                    ? 'border-[#D8B779] bg-[#D8B779]/15 text-[#D8B779]'
                    : 'border-[#524838] bg-[#24211C] text-[#BFB299] hover:text-[#F2E4C9]'
                }`}
              >
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                <span>AI & Nguồn</span>
              </button>
            </div>

            {/* Mode Toggle: Presentation vs Research */}
            <div
              className="inline-flex rounded-md border border-[#524838] bg-[#24211C] p-0.5"
              role="group"
              aria-label="Chế độ hiển thị"
            >
              <button
                type="button"
                onClick={() => onToggleMode('presentation')}
                aria-pressed={mode === 'presentation'}
                aria-label={scene === 'c2' ? 'Chiếu' : undefined}
                className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs transition ${
                  mode === 'presentation'
                    ? 'bg-[#D8B779] font-semibold text-[#171613]'
                    : 'text-[#BFB299] hover:text-[#F2E4C9]'
                }`}
              >
                <MonitorPlay className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Chiếu</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleMode('research')}
                aria-pressed={mode === 'research'}
                aria-label={scene === 'c2' ? 'Nghiên cứu' : undefined}
                className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs transition ${
                  mode === 'research'
                    ? 'bg-[#D8B779] font-semibold text-[#171613]'
                    : 'text-[#BFB299] hover:text-[#F2E4C9]'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Nghiên cứu</span>
              </button>
            </div>

            {/* Duration 25m / 40m */}
            <button
              type="button"
              onClick={() => onToggleDuration(durationMode === '25m' ? '40m' : '25m')}
              title="Chuyển thời lượng 25 phút / 40 phút"
              className="inline-flex items-center gap-1 rounded-md border border-[#524838] bg-[#24211C] px-2 py-1 font-mono text-xs text-[#D8B779] transition hover:border-[#D8B779]"
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{durationMode === '25m' ? '25p' : '40p'}</span>
            </button>

            {/* Fullscreen */}
            <button
              type="button"
              onClick={onToggleFullscreen}
              title="Toàn màn hình (Phím F)"
              aria-label={isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#524838] bg-[#24211C] text-[#F2E4C9] transition hover:border-[#D8B779] hover:text-[#D8B779]"
            >
              {isFullscreen ? (
                <Minimize className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Enlarged Top Timeline Ribbon during Chapter presentation slides (c1-c6) */}
      {showTopTimeline && (
        <div className="shrink-0 border-b border-[#524838]/70 bg-[#1C1A16] px-4 py-1.5">
          <div className="mx-auto w-full max-w-[1800px]">
            <TimelineBar
              currentScene={scene}
              selectedEventId={selectedEventId}
              onSelectMilestone={(ch, evId) => {
                if (ch === 'c5' && evId === 'surrender') {
                  onSetScene('c5', undefined, C5_STEP.overview);
                } else {
                  onSetScene(ch, evId);
                }
              }}
            />
          </div>
        </div>
      )}

      {/* Main Content — proportional 16:9 stage on desktop, fluid column on mobile */}
      <main
        ref={stageHostRef}
        className="relative flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden px-2 py-2 lg:px-0 lg:py-0"
      >
        {isDesktop ? (
          <div
            style={{
              width: DESIGN_W,
              height: DESIGN_H,
              transform: `scale(${stageScale})`,
              transformOrigin: 'center center',
            }}
            className="flex shrink-0 flex-col"
          >
            {children}
          </div>
        ) : (
          <div className="flex min-h-0 w-full flex-1 flex-col">{children}</div>
        )}
      </main>

      {/* Bottom Timeline & Controls (hidden on cover for clean hero) */}
      {!isCover && (
        <footer className="shrink-0 border-t border-[#524838]/80 bg-[#171613]/95 px-4 py-1.5 backdrop-blur-sm">
          <div className="mx-auto flex w-full max-w-[1800px] items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              disabled={!canPrev}
              aria-label="Màn hình trước"
              className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#524838] bg-[#24211C] px-2.5 py-1.5 text-xs font-medium text-[#F2E4C9] transition hover:border-[#D8B779] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Trước</span>
            </button>

            <div className="flex min-w-0 flex-1 items-center justify-center">
              <span className="font-mono text-xs uppercase tracking-widest text-[#BFB299]">
                {scene === 'c1'
                  ? `Chapter 1 · Bối cảnh & chuyển hướng · Slide 0${c1Slide + 1}/05 · Phím ←/→ để chuyển slide`
                  : scene === 'c3'
                  ? `Chapter 3 · Chuẩn bị lực lượng · Slide 0${c3Slide + 1}/03 · Phím ←/→ để chuyển slide`
                  : scene === 'c4'
                  ? `Chapter 4 · Cao trào kháng Nhật · Slide 0${c4Slide + 1}/03 · Phím ←/→ để chuyển slide`
                  : scene === 'c5'
                  ? `Chapter 5 · ${c5Step === C5_STEP.overview ? 'Tổng quan' : `Slide 0${Math.min(c5Step, C5_STEP.uprising)}/03`} · Phím ←/→ để chuyển màn hình`
                  : `${SCENE_TITLES[scene]} · Phím ←/→ để chuyển màn hình`}
              </span>
            </div>

            <button
              type="button"
              onClick={onNext}
              disabled={!canNext}
              aria-label="Màn hình tiếp theo"
              className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#D8B779]/60 bg-[#D8B779]/15 px-3 py-1.5 text-xs font-semibold text-[#D8B779] transition hover:bg-[#D8B779] hover:text-[#171613] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span className="hidden sm:inline">Tiếp</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </footer>
      )}
    </div>
  );
}
