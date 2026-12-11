import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  Flame,
  Globe2,
  Landmark,
  MapPin,
  Maximize2,
  Scale,
  ShieldAlert,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { CHAPTERS_MAP } from '../data/chapters';
import { EVENTS_MAP } from '../data/events';
import { IMAGES_MAP } from '../data/images';
import { SOURCES_MAP } from '../data/sources';
import type { HistoricalImage, PresentationMode } from '../types/presentation';
import { ModalLayer } from './ModalLayer';
import { ArchiveImage } from './ArchiveImage';

interface Chapter1ViewProps {
  slideIndex: number;
  selectedEventId: string;
  onSelectEvent: (id: string) => void;
  onSelectSlide: (slide: number) => void;
  onGoChapter2: () => void;
  mode: PresentationMode;
}

const C1_SLIDES = [
  {
    index: 0,
    numberLabel: '01 / 05',
    shortTitle: 'Bối cảnh thế giới',
    duration: '00:00–00:50',
  },
  {
    index: 1,
    numberLabel: '02 / 05',
    shortTitle: 'Một cổ hai tròng',
    duration: '00:50–01:30',
  },
  {
    index: 2,
    numberLabel: '03 / 05',
    shortTitle: 'Chuyển hướng',
    duration: '01:30–02:10',
  },
  {
    index: 3,
    numberLabel: '04 / 05',
    shortTitle: 'Hội nghị TW lần thứ 6',
    duration: '02:10–02:50',
  },
  {
    index: 4,
    numberLabel: '05 / 05',
    shortTitle: 'Hội nghị TW lần thứ 7',
    duration: '02:50–03:20',
  },
];

export function Chapter1View({
  slideIndex,
  selectedEventId,
  onSelectEvent,
  onSelectSlide,
  onGoChapter2,
  mode,
}: Chapter1ViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [zoomImage, setZoomImage] = useState<HistoricalImage | null>(null);
  const [activeResearchTab, setActiveResearchTab] = useState<'A' | 'B' | 'C'>('A');

  const currentSlideInfo = C1_SLIDES[slideIndex] ?? C1_SLIDES[0];

  useEffect(() => {
    setZoomImage(null);
  }, [slideIndex, selectedEventId, mode]);

  return (
    <section className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border-2 border-[#524838] bg-[#24211C] shadow-2xl">
      {/* CHAPTER 1 SUBHEADER BAR: Presenter, Timeline Milestone & 5-Slide Switcher */}
      <div className="shrink-0 border-b border-[#524838] bg-[#1C1A16] px-4 py-2">
        <div className="mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Left: Chapter & Presenter Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B779]/40 bg-[#D8B779]/10 px-3 py-0.5 text-xs font-semibold text-[#D8B779]">
              <Sparkles className="h-3 w-3 text-[#A83B32]" aria-hidden="true" />
              <span>Chapter 1 · Lê Phạm Hoài Bảo (SE181860)</span>
            </span>
            <span className="hidden font-mono text-xs text-[#BFB299] sm:inline">
              Mốc Timeline: <strong className="text-[#D8B779]">1939–1940</strong>
            </span>
            <span className="rounded bg-[#524838]/40 px-2 py-0.5 font-mono text-xs text-[#BFB299]">
              {currentSlideInfo.duration}
            </span>
          </div>

          {/* Center: 5-Slide Indicator */}
          <div
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#524838] bg-[#24211C] p-1"
            role="tablist"
            aria-label="Chọn slide trong Chapter 1"
          >
            {C1_SLIDES.map((s) => {
              const isActive = s.index === slideIndex;
              return (
                <button
                  key={s.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${s.numberLabel}: ${s.shortTitle}`}
                  onClick={() => onSelectSlide(s.index)}
                  className={`relative flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium transition ${
                    isActive
                      ? 'bg-[#D8B779] font-bold text-[#171613] shadow'
                      : 'text-[#BFB299] hover:bg-[#171613] hover:text-[#F2E4C9]'
                  }`}
                >
                  <span className="font-mono text-[11px]">{s.numberLabel}</span>
                  <span className="hidden xl:inline">{s.shortTitle}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A83B32]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Source Citations */}
          <div className="hidden items-center gap-1 2xl:flex">
            {['S01', 'S02', 'S03'].map((sid) => {
              const src = SOURCES_MAP[sid];
              return src ? (
                <a
                  key={sid}
                  href={src.url}
                  target="_blank"
                  rel="noreferrer"
                  title={src.label}
                  className="inline-flex items-center gap-0.5 rounded border border-[#524838] bg-[#171613] px-1.5 py-0.5 font-mono text-[11px] text-[#BFB299] hover:border-[#D8B779] hover:text-[#D8B779]"
                >
                  {sid} <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                </a>
              ) : null;
            })}
          </div>
        </div>
      </div>

      {/* MAIN PRESENTATION / RESEARCH STAGE */}
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-[#EFE5CF] text-[#1A1916]">
        {mode === 'presentation' ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={slideIndex}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
              transition={{ duration: prefersReducedMotion ? 0.05 : 0.25 }}
              className="flex min-h-0 flex-1 flex-col p-4 sm:p-5 lg:p-6"
            >
              {slideIndex === 0 && (
                <SlideOneWorldContext selectedEventId={selectedEventId} onSelectEvent={onSelectEvent} onZoom={setZoomImage} />
              )}
              {slideIndex === 1 && (
                <SlideTwoDoubleYoke onZoom={(img) => setZoomImage(img)} />
              )}
              {slideIndex === 2 && <SlideThreeStrategicPivot />}
              {slideIndex === 3 && (
                <SlideFourTW6 onZoom={(img) => setZoomImage(img)} />
              )}
              {slideIndex === 4 && (
                <SlideFiveTW7
                  onZoom={(img) => setZoomImage(img)}
                  onGoChapter2={onGoChapter2}
                />
              )}
            </motion.div>
          </AnimatePresence>
        ) : (
          /* RESEARCH MODE VIEW: Full Scholarly Content from VNR_MASTER.md & chapters.ts */
          <div className="doc-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto p-4 sm:p-6">
            <div className="mx-auto w-full max-w-5xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#524838]/40 pb-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-[#A83B32]" aria-hidden="true" />
                  <span className="font-serif-heading font-bold uppercase tracking-wider text-[#1A1916]">
                    Nghiên cứu chuyên sâu · Chapter 1
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveResearchTab('A')}
                    className={`rounded px-2.5 py-1 text-xs font-semibold ${
                      activeResearchTab === 'A'
                        ? 'bg-[#1A1916] text-[#EFE5CF]'
                        : 'border border-[#1A1916]/30 bg-[#F7F0DF] text-[#1A1916]'
                    }`}
                  >
                    Phần A: Nghiên cứu mở rộng
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveResearchTab('B')}
                    className={`rounded px-2.5 py-1 text-xs font-semibold ${
                      activeResearchTab === 'B'
                        ? 'bg-[#1A1916] text-[#EFE5CF]'
                        : 'border border-[#1A1916]/30 bg-[#F7F0DF] text-[#1A1916]'
                    }`}
                  >
                    Phần B: Kịch bản 5 slide
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveResearchTab('C')}
                    className={`rounded px-2.5 py-1 text-xs font-semibold ${
                      activeResearchTab === 'C'
                        ? 'bg-[#1A1916] text-[#EFE5CF]'
                        : 'border border-[#1A1916]/30 bg-[#F7F0DF] text-[#1A1916]'
                    }`}
                  >
                    Phần C: Nguồn &amp; Tư liệu
                  </button>
                </div>
              </div>

              {activeResearchTab === 'A' && <Chapter1ResearchA />}
              {activeResearchTab === 'B' && <Chapter1ResearchB />}
              {activeResearchTab === 'C' && <Chapter1ResearchC />}
            </div>
          </div>
        )}
      </div>

      {/* IMAGE ZOOM LIGHTBOX MODAL */}
        {zoomImage && (
          <ModalLayer label={zoomImage.alt} onClose={() => setZoomImage(null)}>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] max-w-4xl flex-col overflow-hidden rounded-xl border border-[#524838] bg-[#171613] p-4 text-[#F2E4C9] shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3">
                <span className="font-serif-heading text-sm font-semibold text-[#D8B779]">
                  Chi tiết tư liệu lịch sử
                </span>
                <button
                  type="button"
                  onClick={() => setZoomImage(null)}
                  className="inline-flex items-center gap-1 rounded-md border border-[#524838] px-2.5 py-1 text-xs text-[#BFB299] hover:bg-[#24211C] hover:text-[#F2E4C9]"
                  aria-label="Đóng phóng to"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Đóng (Esc)</span>
                </button>
              </div>
              <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-lg bg-black/50 p-2">
                <ArchiveImage
                  src={zoomImage.src}
                  alt={zoomImage.alt}
                  className="max-h-[68vh] w-auto object-contain"
                />
              </div>
              <div className="pt-3 text-xs">
                <p className="font-medium text-[#F2E4C9]">{zoomImage.caption}</p>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[#BFB299]">
                  <span>Nguồn: {zoomImage.credit}</span>
                  <a
                    href={zoomImage.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[#D8B779] hover:underline"
                  >
                    Mở trang nguồn gốc <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </ModalLayer>
        )}
    </section>
  );
}

/* =========================================================================
   SLIDE 1/5: BỐI CẢNH THẾ GIỚI (INTERACTIVE TIMELINE 01/09/1939 – 09/1940)
   ========================================================================= */
interface WorldMilestone {
  id: string;
  date: string;
  shortTitle: string;
  fullTitle: string;
  imageId: string;
  sourceId: string;
  eventSummary: string;
  vietnamImpact: string;
  keyTakeaway: string;
}

const WORLD_MILESTONES: WorldMilestone[] = [
  {
    id: 'ww2-1939',
    date: '01/09/1939',
    shortTitle: 'Thế chiến II bùng nổ',
    fullTitle: 'Chiến tranh thế giới thứ hai bùng nổ tại châu Âu',
    imageId: 'ww2-1939',
    sourceId: 'S03',
    eventSummary:
      'Phát xít Đức tấn công Ba Lan; Anh và Pháp tuyên chiến với Đức, châm ngòi cuộc chiến tranh toàn cầu lan rộng.',
    vietnamImpact:
      'Chính quyền thuộc địa ở Đông Dương tăng đàn áp phong trào yêu nước, hạn chế báo chí và huy động thêm nguồn lực phục vụ chiến tranh.',
    keyTakeaway: 'Không gian đấu tranh công khai, hợp pháp bị thu hẹp mạnh.',
  },
  {
    id: 'france-1940',
    date: '06/1940',
    shortTitle: 'Pháp thất bại trước Đức',
    fullTitle: 'Nước Pháp thất bại và đầu hàng phát xít Đức',
    imageId: 'france-1940',
    sourceId: 'S03',
    eventSummary:
      'Quân đội phát xít Đức tiến vào Paris (tháng 6/1940); chính phủ Pétain ký hiệp định đình chiến, chính quốc Pháp suy sụp.',
    vietnamImpact:
      'Thất bại của chính quốc làm suy yếu vị thế của chính quyền thuộc địa Pháp trước sức ép quân sự của Nhật, dù bộ máy cai trị ở Đông Dương vẫn tồn tại.',
    keyTakeaway: 'Vị thế suy yếu của Pháp tạo điều kiện để Nhật gia tăng sức ép ở Đông Dương.',
  },
  {
    id: 'japan-1940',
    date: '09/1940',
    shortTitle: 'Nhật vào Đông Dương',
    fullTitle: 'Phát xít Nhật tiến vào Đông Dương',
    imageId: 'ww2-context',
    sourceId: 'S02',
    eventSummary:
      'Tháng 9/1940, quân đội Nhật Bản tiến vào biên giới Lạng Sơn – Đồng Đăng; thực dân Pháp nhanh chóng thỏa hiệp, cấu kết với Nhật.',
    vietnamImpact:
      'Nhân dân Việt Nam rơi vào cảnh “một cổ hai tròng” dưới ách thống trị của cả Pháp lẫn Nhật (lưu ý: Pháp vẫn duy trì bộ máy cai trị dưới sức ép Nhật đến tháng 3/1945).',
    keyTakeaway: 'Nhật vào Đông Dương làm mâu thuẫn dân tộc gay gắt hơn, sau khi TW lần thứ 6 đã mở đầu chuyển hướng vào 11/1939.',
  },
];

const WORLD_EVENT_IDS = ['ww2', 'france', 'japan'];

function SlideOneWorldContext({
  onZoom,
  selectedEventId,
  onSelectEvent,
}: {
  onZoom: (img: HistoricalImage) => void;
  selectedEventId: string;
  onSelectEvent: (id: string) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const activeIdx = Math.max(0, WORLD_EVENT_IDS.indexOf(selectedEventId));
  const setActiveIdx = (index: number) => onSelectEvent(WORLD_EVENT_IDS[Math.max(0, Math.min(2, index))]);

  const current = WORLD_MILESTONES[activeIdx];
  const img = IMAGES_MAP[current.imageId];
  const progressRatio = activeIdx / (WORLD_MILESTONES.length - 1);

  return (
    <div className="flex min-h-0 flex-1 flex-col justify-between gap-3">
      {/* Header */}
      <div className="flex shrink-0 flex-wrap items-end justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#A83B32]/12 px-2.5 py-0.5 text-xs font-bold text-[#A83B32]">
            <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
            Slide 1/5 · Bối cảnh quốc tế &amp; Đông Dương
          </span>
          <h2 className="mt-1 font-serif-heading text-2xl font-black uppercase tracking-tight text-[#1A1916] sm:text-3xl lg:text-[32px]">
            Bối cảnh thế giới (1939–1940)
          </h2>
        </div>

        {/* Stepper buttons for active world milestone */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveIdx(activeIdx - 1)}
            disabled={activeIdx === 0}
            aria-label="Mốc bối cảnh trước"
            className="inline-flex items-center gap-1 rounded-md border border-[#1A1916]/30 bg-[#F7F0DF] px-2.5 py-1 text-xs font-semibold text-[#1A1916] transition hover:border-[#A83B32] disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Mốc trước</span>
          </button>
          <span className="rounded bg-[#1A1916] px-2 py-1 font-mono text-xs font-bold text-[#D8B779]">
            {activeIdx + 1}/3
          </span>
          <button
            type="button"
            onClick={() =>
              setActiveIdx(activeIdx + 1)
            }
            disabled={activeIdx === WORLD_MILESTONES.length - 1}
            aria-label="Mốc bối cảnh tiếp theo"
            className="inline-flex items-center gap-1 rounded-md border border-[#1A1916]/30 bg-[#F7F0DF] px-2.5 py-1 text-xs font-semibold text-[#1A1916] transition hover:border-[#A83B32] disabled:opacity-40"
          >
            <span>Mốc tiếp</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Interactive 3-Node Horizontal Timeline Bar */}
      <div
        className="relative shrink-0 rounded-xl border border-[#1A1916]/25 bg-[#F7F0DF] px-6 py-3 shadow-sm"
        role="tablist"
        aria-label="Trục thời gian bối cảnh thế giới 1939–1940"
      >
        {/* Connecting SVG Line */}
        <svg
          viewBox="0 0 1000 10"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute left-[16%] right-[16%] top-[28px] h-2.5 w-[68%]"
        >
          <line
            x1="0"
            y1="5"
            x2="1000"
            y2="5"
            stroke="#C7B99D"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <motion.line
            x1="0"
            y1="5"
            x2="1000"
            y2="5"
            stroke="#A83B32"
            strokeWidth="3.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: progressRatio }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.45,
              ease: 'easeOut',
            }}
          />
        </svg>

        <div className="relative z-10 grid grid-cols-3 gap-2">
          {WORLD_MILESTONES.map((m, idx) => {
            const isActive = idx === activeIdx;
            const isPassed = idx < activeIdx;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className="group flex flex-col items-center text-center focus-visible:outline-none"
              >
                <div className="relative flex h-8 w-8 items-center justify-center">
                  {isActive && (
                    <motion.span
                      layoutId="c1-s1-active-node"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full border-2 border-[#A83B32] bg-[#A83B32]/15"
                    />
                  )}
                  <span
                    className={`relative h-3.5 w-3.5 rounded-full border-2 transition ${
                      isActive
                        ? 'border-[#A83B32] bg-[#A83B32]'
                        : isPassed
                        ? 'border-[#A83B32] bg-[#D8B779]'
                        : 'border-[#524838] bg-[#EFE5CF] group-hover:border-[#A83B32]'
                    }`}
                  />
                </div>
                <span
                  className={`mt-1 font-mono text-sm font-extrabold transition ${
                    isActive ? 'text-[#A83B32]' : 'text-[#1A1916]'
                  }`}
                >
                  {m.date}
                </span>
                <span className="text-xs font-medium text-[#524838]">
                  {m.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Spotlight Stage with Crossfade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.25 }}
          className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-12"
        >
          {/* Left 7 cols: Archival Photo Spotlight */}
          <div className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#1A1916]/30 bg-[#171613] shadow-md lg:col-span-7">
            {img && (
              <>
                <div className="group relative flex min-h-[220px] flex-1 items-center justify-center overflow-hidden bg-[#171613] p-2">
                  <ArchiveImage
                    src={img.src}
                    alt={img.alt}
                    className="max-h-full max-w-full rounded object-contain transition duration-300 group-hover:scale-[1.02]"
                  />
                  <button
                    type="button"
                    onClick={() => onZoom(img)}
                    aria-label={`Phóng to ảnh ${current.shortTitle}`}
                    className="absolute right-3 top-3 inline-flex items-center gap-1 rounded border border-[#D8B779]/50 bg-[#171613]/85 px-2.5 py-1 text-xs font-medium text-[#F2E4C9] backdrop-blur-sm transition hover:border-[#D8B779] hover:text-[#D8B779]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Phóng to</span>
                  </button>
                  <span className="absolute left-3 top-3 rounded border border-[#D8B779]/40 bg-[#171613]/85 px-2.5 py-0.5 font-mono text-xs font-bold text-[#D8B779]">
                    {current.date}
                  </span>
                </div>
                <div className="shrink-0 border-t border-[#524838]/70 bg-[#24211C] px-4 py-2 text-xs text-[#F2E4C9]">
                  <p className="font-medium leading-snug">{img.caption}</p>
                  <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#BFB299]">
                    <span>{img.credit}</span>
                    <a
                      href={img.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#D8B779] hover:underline"
                    >
                      Nguồn gốc <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right 5 cols: Event Breakdown & Impact on Vietnam */}
          <div className="flex min-h-0 flex-col justify-between gap-3 rounded-xl border border-[#1A1916]/25 bg-[#F7F0DF] p-4 shadow-sm lg:col-span-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#1A1916]/15 pb-2">
                <span className="font-mono text-sm font-black text-[#A83B32]">
                  {current.date}
                </span>
                <span className="rounded bg-[#1A1916]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#524838]">
                  Nguồn {current.sourceId}
                </span>
              </div>

              <h3 className="font-serif-heading text-xl font-bold leading-snug text-[#1A1916]">
                {current.fullTitle}
              </h3>

              {/* Diễn biến */}
              <div className="rounded-lg border border-[#1A1916]/15 bg-[#EFE5CF] p-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#524838]">
                  Diễn biến thế giới
                </span>
                <p className="mt-1 text-sm leading-relaxed text-[#1A1916]">
                  {current.eventSummary}
                </p>
              </div>

              {/* Tác động đến Việt Nam */}
              <div className="rounded-lg border-l-4 border-[#A83B32] bg-[#A83B32]/10 p-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#A83B32]">
                  Tác động trực tiếp đến Việt Nam
                </span>
                <p className="mt-1 text-sm leading-relaxed text-[#1A1916]">
                  {current.vietnamImpact}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-[#1A1916]/20 bg-[#E4D6B8] px-3.5 py-2.5 text-xs font-semibold text-[#1A1916] sm:text-sm">
              <span className="text-[#A83B32]">Điểm chốt: </span>
              {current.keyTakeaway}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Concise Footer Context Strip */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-lg border border-[#1A1916]/20 bg-[#E4D6B8] px-4 py-1.5 text-xs text-[#3A352D]">
        <span>
          <strong className="text-[#A83B32]">Diễn biến tiếp theo của Thế chiến II:</strong>{' '}
          06/1941 Đức tấn công Liên Xô · 12/1941 Chiến tranh Thái Bình Dương bùng nổ.
        </span>
        <span className="font-mono text-[11px] font-semibold text-[#524838]">
          Nhấp từng mốc trên trục để xem tư liệu
        </span>
      </div>
    </div>
  );
}

/* =========================================================================
   SLIDE 2/5: VIỆT NAM – “MỘT CỔ HAI TRÒNG” (CONVERGING FORCE DIAGRAM)
   ========================================================================= */
function SlideTwoDoubleYoke({
  onZoom,
}: {
  onZoom: (img: HistoricalImage) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const japanImg = IMAGES_MAP['ww2-context'];

  return (
    <div className="flex min-h-0 flex-1 flex-col justify-between gap-3">
      {/* Header */}
      <div className="shrink-0">
        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#A83B32]/12 px-2.5 py-0.5 text-xs font-bold text-[#A83B32]">
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          Slide 2/5 · Tác động đến xã hội Việt Nam từ tháng 9/1940
        </span>
        <h2 className="mt-1 font-serif-heading text-2xl font-black uppercase tracking-tight text-[#1A1916] sm:text-3xl lg:text-[32px]">
          Việt Nam: “Một cổ hai tròng” Pháp – Nhật
        </h2>
      </div>

      {/* Converging Force Visual Diagram: France (Left) -> People (Center) <- Japan (Right) */}
      <div className="grid min-h-0 flex-1 grid-cols-1 items-stretch gap-3 lg:grid-cols-12">
        {/* LEFT FORCE: Thực dân Pháp */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.35 }}
          className="flex flex-col justify-between rounded-xl border-2 border-[#524838] bg-[#F7F0DF] p-4 shadow-sm lg:col-span-4"
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#1A1916]/15 pb-2">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1A1916] font-mono text-xs font-bold text-[#D8B779]">
                  01
                </span>
                <div>
                  <h3 className="font-serif-heading text-lg font-extrabold text-[#1A1916]">
                    Thực dân Pháp
                  </h3>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#524838]">
                    Ách thống trị cũ (duy trì đến 03/1945)
                  </p>
                </div>
              </div>
            </div>

            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#3A352D]">
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1A1916]" />
                <span>
                  <strong>Tăng đàn áp:</strong> Thu hẹp các quyền dân chủ, bắt bớ và tù đày cán bộ, quần chúng yêu nước.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1A1916]" />
                <span>
                  <strong>“Kinh tế chỉ huy”:</strong> Tăng sưu thuế, độc quyền kiểm soát sản xuất, lưu thông và trưng thu tài sản.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1A1916]" />
                <span>
                  <strong>Bắt lính, phu dịch:</strong> Huy động sức người, sức của phục vụ chiến tranh và bộ máy cai trị.
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-3 rounded-lg border border-[#1A1916]/20 bg-[#E4D6B8] px-3 py-2 text-xs text-[#1A1916]">
            <strong>Lưu ý lịch sử:</strong> Pháp không mất quyền cai trị năm 1940 mà duy trì bộ máy dưới sức ép Nhật đến 09/03/1945.
          </div>
        </motion.div>

        {/* CENTER CONVERGING DIAGRAM CORE: Nhân dân Việt Nam */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-[#A83B32] bg-[#171613] p-4 text-center text-[#F2E4C9] shadow-lg lg:col-span-4">
          {/* Animated Converging Arrows Visual */}
          <div className="flex w-full items-center justify-center gap-3">
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { x: [0, 7, 0] }
              }
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="flex items-center gap-1 rounded-full border border-[#D8B779]/50 bg-[#24211C] px-2.5 py-1 font-mono text-[11px] font-bold text-[#D8B779]"
            >
              <span>PHÁP</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#A83B32]" aria-hidden="true" />
            </motion.div>

            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#A83B32] bg-[#A83B32]/20 text-[#D8B779]">
              <Users className="h-5 w-5" aria-hidden="true" />
            </span>

            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { x: [0, -7, 0] }
              }
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="flex items-center gap-1 rounded-full border border-[#A83B32]/60 bg-[#24211C] px-2.5 py-1 font-mono text-[11px] font-bold text-[#D8B779]"
            >
              <ChevronLeft className="h-3.5 w-3.5 text-[#A83B32]" aria-hidden="true" />
              <span>NHẬT</span>
            </motion.div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D8B779]">
              Áp bức kép chồng chất
            </p>
            <h3 className="mt-1 font-serif-heading text-2xl font-black uppercase text-[#F2E4C9]">
              Nhân dân Việt Nam
            </h3>
            <span className="mt-1.5 inline-block rounded-full bg-[#A83B32] px-3.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-[#F2E4C9]">
              “Một cổ hai tròng”
            </span>
          </div>

          {/* Pressure Breakdown Pills */}
          <div className="grid w-full grid-cols-2 gap-2 text-left text-xs">
            <div className="rounded-lg border border-[#524838] bg-[#24211C] p-2.5">
              <span className="font-bold text-[#D8B779]">Nhiều tầng lớp chịu sức ép</span>
              <p className="mt-0.5 text-[#BFB299]">
                Đời sống công nhân, nông dân và các tầng lớp khác chịu tác động ở mức độ khác nhau.
              </p>
            </div>
            <div className="rounded-lg border border-[#524838] bg-[#24211C] p-2.5">
              <span className="font-bold text-[#D8B779]">Mâu thuẫn dân tộc gay gắt hơn</span>
              <p className="mt-0.5 text-[#BFB299]">
                Sự thống trị của Pháp và Nhật làm yêu cầu giải phóng dân tộc thêm cấp bách.
              </p>
            </div>
          </div>

          <div className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#D8B779]/40 bg-[#D8B779]/10 px-3 py-2 text-xs font-semibold text-[#D8B779]">
            <Flame className="h-4 w-4 shrink-0 text-[#A83B32]" aria-hidden="true" />
            <span>Giải phóng dân tộc thêm cấp bách</span>
          </div>
        </div>

        {/* RIGHT FORCE: Phát xít Nhật */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.35 }}
          className="flex flex-col justify-between rounded-xl border-2 border-[#A83B32]/70 bg-[#F7F0DF] p-4 shadow-sm lg:col-span-4"
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#1A1916]/15 pb-2">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#A83B32] font-mono text-xs font-bold text-[#EFE5CF]">
                  02
                </span>
                <div>
                  <h3 className="font-serif-heading text-lg font-extrabold text-[#1A1916]">
                    Phát xít Nhật
                  </h3>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A83B32]">
                    Ách xâm lược mới (từ 09/1940)
                  </p>
                </div>
              </div>
            </div>

            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#3A352D]">
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A83B32]" />
                <span>
                  <strong>Cướp đoạt tài nguyên:</strong> Vơ vét nguyên liệu chiến lược (than, cao su, kim loại) phục vụ chiến tranh.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A83B32]" />
                <span>
                  <strong>Bóc lột nông nghiệp:</strong> Ép nông dân nhổ lúa, hoa màu để trồng đay, thầu dầu; thu mua lương thực giá rẻ mạt.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A83B32]" />
                <span>
                  <strong>Gánh nặng quân phí:</strong> Nhật buộc chính quyền Pháp cung cấp tiền và lương thực, làm tăng gánh nặng lên người dân.
                </span>
              </li>
            </ul>
          </div>

          {/* Compact Zoomable Evidence */}
          {japanImg && (
            <button
              type="button"
              onClick={() => onZoom(japanImg)}
              className="group mt-3 flex items-center gap-3 rounded-lg border border-[#1A1916]/25 bg-[#171613] p-2 text-left transition hover:border-[#D8B779]"
            >
              <ArchiveImage
                src={japanImg.src}
                alt={japanImg.alt}
                className="h-24 w-36 shrink-0 rounded object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] font-bold uppercase text-[#D8B779]">
                  Tư liệu 09/1940 · Nhấn phóng to
                </p>
                <p className="line-clamp-2 text-xs text-[#F2E4C9]">
                  Quân Nhật tiến vào Đồng Đăng, mở đầu ách thống trị kép Pháp – Nhật.
                </p>
              </div>
              <Maximize2 className="h-4 w-4 shrink-0 text-[#D8B779] opacity-75 group-hover:opacity-100" aria-hidden="true" />
            </button>
          )}
        </motion.div>
      </div>

      {/* Bottom Takeaway Bar */}
      <div className="shrink-0 rounded-lg border-l-4 border-[#A83B32] bg-[#E4D6B8] px-4 py-2 text-xs font-medium text-[#1A1916] sm:text-sm">
        <strong className="font-bold text-[#A83B32]">Hệ quả từ 09/1940: </strong>
        Ách thống trị Pháp – Nhật làm mâu thuẫn dân tộc gay gắt hơn và thúc đẩy việc tiếp tục chuyển hướng đã bắt đầu ở TW lần thứ 6 (11/1939).
      </div>
    </div>
  );
}

/* =========================================================================
   SLIDE 3/5: TẠI SAO PHẢI CHUYỂN HƯỚNG CHIẾN LƯỢC? (1936–1939 vs 1939–1945)
   ========================================================================= */
const COMPARISON_ROWS = [
  {
    criteria: 'Nhiệm vụ trước mắt',
    before: 'Đòi tự do, dân sinh, dân chủ, cơm áo và hòa bình.',
    after: 'Đặt nhiệm vụ chống đế quốc, giải phóng dân tộc lên hàng đầu.',
  },
  {
    criteria: 'Mục tiêu chiến lược',
    before: 'Độc lập dân tộc vẫn là mục tiêu lâu dài; các yêu sách dân chủ là nhiệm vụ trước mắt.',
    after: 'Độc lập dân tộc vẫn là mục tiêu chiến lược, nay trở thành nhiệm vụ trực tiếp và cấp bách.',
  },
  {
    criteria: 'Phương thức đấu tranh',
    before: 'Công khai, hợp pháp và nửa hợp pháp (báo chí, mít tinh, nghị trường).',
    after: 'Bí mật, bất hợp pháp; kết hợp đấu tranh chính trị với chuẩn bị khởi nghĩa vũ trang.',
  },
  {
    criteria: 'Tổ chức mặt trận',
    before: 'Mặt trận Dân chủ Đông Dương.',
    after: 'Mặt trận Thống nhất dân tộc phản đế Đông Dương → sau là Mặt trận Việt Minh.',
  },
];

function SlideThreeStrategicPivot() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex min-h-0 flex-1 flex-col justify-between gap-3">
      {/* Header + Core Pivot Pill */}
      <div className="flex shrink-0 flex-wrap items-end justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#A83B32]/12 px-2.5 py-0.5 text-xs font-bold text-[#A83B32]">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            Slide 3/5 · Cơ sở của bước ngoặt 1939
          </span>
          <h2 className="mt-1 font-serif-heading text-2xl font-black uppercase tracking-tight text-[#1A1916] sm:text-3xl lg:text-[32px]">
            Tại sao phải chuyển hướng chiến lược?
          </h2>
        </div>

        {/* Highlighted Transformation Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#A83B32] bg-[#171613] px-4 py-1.5 text-xs font-bold text-[#F2E4C9] shadow">
          <span>Ưu tiên trước mắt:</span>
          <span className="text-[#BFB299]">Dân sinh, dân chủ</span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { x: [0, 4, 0] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            className="text-[#D8B779]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.span>
          <span className="text-[#D8B779]">Giải phóng dân tộc</span>
        </div>
      </div>

      {/* Column Headers */}
      <div className="grid shrink-0 grid-cols-1 gap-2 lg:grid-cols-12">
        <div className="hidden rounded-lg bg-[#E4D6B8] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#524838] lg:col-span-2 lg:flex lg:items-center">
          Tiêu chí
        </div>
        <div className="rounded-lg border border-[#524838]/40 bg-[#E4D6B8]/80 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#3A352D] lg:col-span-4">
          Giai đoạn 1936–1939 · Phong trào Dân chủ
        </div>
        <div className="hidden items-center justify-center lg:col-span-1 lg:flex">
          <span className="font-mono text-xs font-bold text-[#A83B32]">CHUYỂN</span>
        </div>
        <div className="rounded-lg border border-[#A83B32] bg-[#A83B32] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#EFE5CF] lg:col-span-5">
          Giai đoạn 1939–1945 · Giải phóng dân tộc
        </div>
      </div>

      {/* 4 Staggered Transformation Rows */}
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-2.5">
        {COMPARISON_ROWS.map((row, idx) => (
          <motion.div
            key={row.criteria}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.05 : 0.3,
              delay: prefersReducedMotion ? 0 : idx * 0.09,
            }}
            className="grid flex-1 grid-cols-1 items-stretch gap-2 lg:grid-cols-12"
          >
            {/* Criteria */}
            <div className="flex items-center rounded-xl border border-[#1A1916]/20 bg-[#E4D6B8]/70 px-3.5 py-2 lg:col-span-2">
              <span className="font-serif-heading text-sm font-bold text-[#1A1916]">
                {row.criteria}
              </span>
            </div>

            {/* 1936-1939 */}
            <div className="flex items-center rounded-xl border border-[#1A1916]/20 bg-[#F7F0DF] px-4 py-2 text-sm leading-snug text-[#3A352D] lg:col-span-4">
              {row.before}
            </div>

            {/* Animated Bridge Arrow */}
            <div className="hidden items-center justify-center lg:col-span-1 lg:flex">
              <motion.span
                initial={prefersReducedMotion ? false : { scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: prefersReducedMotion ? 0 : idx * 0.09 + 0.12 }}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#A83B32]/50 bg-[#A83B32]/12 text-[#A83B32]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            </div>

            {/* 1939-1945 Highlight */}
            <div className="flex items-center rounded-xl border-2 border-[#A83B32]/65 bg-[#171613] px-4 py-2 text-sm font-semibold leading-snug text-[#F2E4C9] shadow-sm lg:col-span-5">
              <span className="mr-2.5 h-2 w-2 shrink-0 rounded-full bg-[#D8B779]" />
              <span>{row.after}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Analytical Synthesis */}
      <div className="shrink-0 rounded-lg border-l-4 border-[#A83B32] bg-[#E4D6B8] px-4 py-2 text-xs font-medium text-[#1A1916] sm:text-sm">
        <strong className="font-bold text-[#A83B32]">Lý do cốt lõi: </strong>
        Thế chiến II bùng nổ và Pháp tăng đàn áp ở Đông Dương. Trong bối cảnh đó, Đảng đưa <strong>giải phóng dân tộc</strong> lên hàng đầu để tập hợp rộng rãi các lực lượng yêu nước.
      </div>
    </div>
  );
}

/* =========================================================================
   SLIDE 4/5: HỘI NGHỊ TRUNG ƯƠNG 6 (6–9/11/1939) – ARCHIVAL DOSSIER SPLIT
   ========================================================================= */
const TW6_POLICIES = [
  {
    num: '01',
    title: 'Đặt giải phóng dân tộc lên hàng đầu',
    detail:
      'Xác định chống đế quốc, giải phóng dân tộc là nhiệm vụ cấp bách trước mắt.',
  },
  {
    num: '02',
    title: 'Điều chỉnh khẩu hiệu ruộng đất',
    detail:
      'Tạm gác khẩu hiệu cách mạng ruộng đất triệt để; chỉ tịch thu ruộng đất của đế quốc và Việt gian để tranh thủ rộng rãi các tầng lớp.',
  },
  {
    num: '03',
    title: 'Lập Mặt trận phản đế Đông Dương',
    detail:
      'Chủ trương thành lập Mặt trận Thống nhất dân tộc phản đế Đông Dương thay cho Mặt trận Dân chủ nhằm mở rộng khối đoàn kết.',
  },
  {
    num: '04',
    title: 'Chuyển hình thức tổ chức & đấu tranh',
    detail:
      'Rút vào hoạt động bí mật, bất hợp pháp; chuyển trọng tâm công tác về nông thôn và chuẩn bị điều kiện tiến tới khởi nghĩa.',
  },
];

function SlideFourTW6({ onZoom }: { onZoom: (img: HistoricalImage) => void }) {
  const prefersReducedMotion = useReducedMotion();
  const nvcImg = IMAGES_MAP['nguyen-van-cu'];

  return (
    <div className="flex min-h-0 flex-1 flex-col justify-between gap-3">
      {/* Header */}
      <div className="flex shrink-0 flex-wrap items-end justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#A83B32]/12 px-2.5 py-0.5 text-xs font-bold text-[#A83B32]">
            <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
            Slide 4/5 · Bước ngoặt mở đầu (6–9/11/1939)
          </span>
          <h2 className="mt-1 font-serif-heading text-2xl font-black uppercase tracking-tight text-[#1A1916] sm:text-3xl lg:text-[32px]">
            Hội nghị Trung ương lần thứ 6 (11/1939)
          </h2>
        </div>

        <a
          href={SOURCES_MAP['S01']?.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#1A1916]/30 bg-[#F7F0DF] px-3 py-1.5 font-mono text-xs font-semibold text-[#1A1916] hover:border-[#A83B32] hover:text-[#A83B32]"
        >
          <span>Văn kiện Nghị quyết TW lần thứ 6 (S01)</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Asymmetric 40/60 Archival Dossier Layout */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-12">
        {/* LEFT 5 cols (~40%): Portrait of Nguyễn Văn Cừ + Location Dossier */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.3 }}
          className="flex min-h-0 flex-col justify-between gap-3 rounded-xl border-2 border-[#524838] bg-[#171613] p-4 text-[#F2E4C9] shadow-md lg:col-span-5"
        >
          {/* Portrait Container */}
          {nvcImg && (
            <div className="group relative flex min-h-[210px] flex-1 items-center justify-center overflow-hidden rounded-lg border border-[#D8B779]/40 bg-[#24211C] p-2">
              <ArchiveImage
                src={nvcImg.src}
                alt={nvcImg.alt}
                className="max-h-full max-w-full rounded object-contain transition duration-300 group-hover:scale-[1.03]"
              />
              <button
                type="button"
                onClick={() => onZoom(nvcImg)}
                aria-label="Phóng to chân dung Tổng Bí thư Nguyễn Văn Cừ"
                className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded border border-[#D8B779]/50 bg-[#171613]/85 px-2 py-1 text-[11px] font-medium text-[#F2E4C9] hover:border-[#D8B779] hover:text-[#D8B779]"
              >
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                <span>Phóng to</span>
              </button>
              <span className="absolute bottom-2 left-2 rounded bg-[#171613]/85 px-2 py-0.5 font-mono text-[10px] text-[#D8B779]">
                Tư liệu 1939 · Wikimedia Commons
              </span>
            </div>
          )}

          {/* Dossier Metadata */}
          <div className="shrink-0 space-y-2 rounded-lg border border-[#524838] bg-[#24211C] p-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#D8B779]">
                Người chủ trì hội nghị
              </p>
              <h3 className="font-serif-heading text-lg font-bold text-[#F2E4C9]">
                Tổng Bí thư Nguyễn Văn Cừ
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-1.5 border-t border-[#524838]/70 pt-2 text-xs text-[#BFB299] sm:grid-cols-2">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-[#D8B779]" aria-hidden="true" />
                <span>
                  <strong className="text-[#F2E4C9]">6–9/11/1939</strong>
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D8B779]" aria-hidden="true" />
                <span>
                  <strong className="text-[#F2E4C9]">Bà Điểm, Hóc Môn, Gia Định</strong>
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT 7 cols (~60%): 4 Core Resolutions (2x2 Grid) + Historical Significance */}
        <div className="flex min-h-0 flex-col justify-between gap-3 lg:col-span-7">
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
            {TW6_POLICIES.map((p, idx) => (
              <motion.div
                key={p.num}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.05 : 0.28,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                }}
                className="flex flex-col justify-between rounded-xl border border-[#1A1916]/25 bg-[#F7F0DF] p-4 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-[#A83B32] px-2 py-0.5 font-mono text-xs font-bold text-[#EFE5CF]">
                      Chủ trương {p.num}
                    </span>
                    <Compass className="h-4 w-4 text-[#A83B32]/70" aria-hidden="true" />
                  </div>
                  <h3 className="mt-2 font-serif-heading text-base font-extrabold leading-snug text-[#1A1916]">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#3A352D] sm:text-sm">
                    {p.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Historical Significance Banner */}
          <div className="shrink-0 rounded-xl border-2 border-[#A83B32] bg-[#A83B32]/12 px-4 py-3 text-xs text-[#1A1916] sm:text-sm">
            <div className="flex items-center gap-2 font-bold text-[#A83B32]">
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Ý nghĩa lịch sử của Hội nghị Trung ương lần thứ 6:</span>
            </div>
            <p className="mt-1 leading-relaxed">
              <strong>Mở đầu</strong> quá trình chuyển hướng trong bối cảnh Thế chiến II bùng nổ và Pháp tăng đàn áp. TW lần thứ 6 (11/1939) diễn ra trước khi Nhật vào Đông Dương (09/1940), nên sự kiện này không phải nguyên nhân của quyết định TW lần thứ 6.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SLIDE 5/5: HỘI NGHỊ TRUNG ƯƠNG 7 (11/1940) & TIMELINE TW lần thứ 6 → TW lần thứ 7 → TW lần thứ 8
   ========================================================================= */
const TW7_DECISIONS = [
  {
    id: 'continue',
    badge: '01 · Đường lối',
    title: 'Tiếp tục chuyển hướng TW lần thứ 6',
    detail:
      'Khẳng định chủ trương đặt giải phóng dân tộc lên hàng đầu, xác định rõ kẻ thù chính của nhân dân Đông Dương là đế quốc Pháp – Nhật.',
  },
  {
    id: 'bacson',
    badge: '02 · Lực lượng vũ trang',
    title: 'Duy trì lực lượng Bắc Sơn',
    detail:
      'Chủ trương giữ gìn và phát triển đội du kích Bắc Sơn (khởi nghĩa 27/09/1940), xây dựng căn cứ địa cách mạng lâu dài.',
  },
  {
    id: 'namky',
    badge: '03 · Bài học thời cơ',
    title: 'Chủ trương hoãn khởi nghĩa Nam Kỳ',
    detail:
      'Thảo luận điều kiện khởi nghĩa và quyết định hoãn khởi nghĩa Nam Kỳ vì thời cơ chưa chín muồi (lệnh không đến kịp trước khi khởi nghĩa nổ ra ngày 23/11/1940).',
  },
];

const SHIFT_CHAIN = [
  {
    code: 'TW lần thứ 6',
    date: '11/1939',
    stage: 'MỞ ĐẦU',
    place: 'Bà Điểm, Gia Định',
    desc: 'Đặt giải phóng dân tộc lên trước, mở đầu chuyển hướng.',
    status: 'done' as const,
  },
  {
    code: 'TW lần thứ 7',
    date: '11/1940',
    stage: 'TIẾP TỤC',
    place: 'Đình Bảng, Bắc Ninh',
    desc: 'Phát triển chủ trương, duy trì Bắc Sơn, cân nhắc thời cơ.',
    status: 'current' as const,
  },
  {
    code: 'TW lần thứ 8',
    date: '05/1941',
    stage: 'HOÀN CHỈNH',
    place: 'Pác Bó, Cao Bằng',
    desc: 'Hoàn chỉnh chiến lược, thành lập Mặt trận Việt Minh.',
    status: 'next' as const,
  },
];

function SlideFiveTW7({
  onZoom,
  onGoChapter2,
}: {
  onZoom: (img: HistoricalImage) => void;
  onGoChapter2: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const bacSonImg = IMAGES_MAP['bacson-1940'];
  const namKyImg = IMAGES_MAP['namky-1940'];

  return (
    <div className="flex min-h-0 flex-1 flex-col justify-between gap-3">
      {/* Header */}
      <div className="flex shrink-0 flex-wrap items-end justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#A83B32]/12 px-2.5 py-0.5 text-xs font-bold text-[#A83B32]">
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            Slide 5/5 · Tiếp nối chuyển hướng &amp; kết nối Chapter 2
          </span>
          <h2 className="mt-1 font-serif-heading text-2xl font-black uppercase tracking-tight text-[#1A1916] sm:text-3xl lg:text-[32px]">
            Hội nghị Trung ương lần thứ 7 (11/1940)
          </h2>
        </div>
        <span className="rounded-md border border-[#1A1916]/25 bg-[#F7F0DF] px-3 py-1 font-mono text-xs font-semibold text-[#524838]">
          11/1940 · Nguồn S01, S02
        </span>
      </div>

      {/* UPPER TIER: 3 Policy Pillars (8 cols) + Paired Historical Evidence (4 cols) */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 overflow-hidden lg:grid-cols-12">
        {/* 3 Decisions */}
        <div className="grid min-h-0 grid-cols-1 gap-3 md:grid-cols-3 lg:col-span-8">
          {TW7_DECISIONS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.05 : 0.28,
                delay: prefersReducedMotion ? 0 : idx * 0.08,
              }}
              className="flex min-h-0 flex-col justify-between overflow-hidden rounded-xl border border-[#1A1916]/25 bg-[#F7F0DF] p-3.5 shadow-sm"
            >
              <div>
                <span className="inline-block rounded bg-[#1A1916] px-2 py-0.5 font-mono text-[11px] font-bold text-[#D8B779]">
                  {item.badge}
                </span>
                <h3 className="mt-2 font-serif-heading text-base font-extrabold leading-snug text-[#1A1916]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3A352D] sm:text-sm">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Paired Archival Evidence: Bắc Sơn & Nam Kỳ (Full-width clear images) */}
        <div className="grid min-h-0 grid-cols-2 gap-2.5 overflow-hidden lg:col-span-4 lg:grid-cols-1 lg:grid-rows-[minmax(0,1fr)_minmax(0,1fr)]">
          {[
            { img: bacSonImg, tag: 'Bắc Sơn (27/09/1940)', note: 'TW lần thứ 7 chủ trương duy trì đội du kích', isMap: true },
            { img: namKyImg, tag: 'Nam Kỳ (23/11/1940)', note: 'Lệnh hoãn chưa đến kịp trước giờ nổ ra', isMap: false },
          ].map(({ img, tag, note, isMap }) =>
            img ? (
              <button
                key={img.id}
                type="button"
                onClick={() => onZoom(img)}
                className="group flex min-h-0 h-full flex-col overflow-hidden rounded-xl border border-[#1A1916]/30 bg-[#171613] text-left transition hover:border-[#D8B779]"
              >
                <div className="relative min-h-0 w-full flex-1 overflow-hidden bg-[#171613]">
                  <ArchiveImage
                    src={img.src}
                    alt={img.alt}
                    className={`h-full w-full transition duration-200 group-hover:scale-105 ${
                      isMap ? 'object-contain p-1' : 'object-cover object-center'
                    }`}
                  />
                  <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded bg-black/75 px-2 py-0.5 text-[10px] text-[#F2E4C9] opacity-85 group-hover:text-[#D8B779] group-hover:opacity-100">
                    <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" /> Phóng to
                  </span>
                </div>
                <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[#524838]/70 bg-[#24211C] px-3 py-1.5">
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] font-bold text-[#D8B779]">
                      {tag}
                    </span>
                    <p className="truncate text-[11px] text-[#F2E4C9]">
                      {note}
                    </p>
                  </div>
                </div>
              </button>
            ) : null
          )}
        </div>
      </div>

      {/* LOWER TIER: Animated Timeline TW lần thứ 6 (Mở đầu) → TW lần thứ 7 (Tiếp tục) → TW lần thứ 8 (Hoàn chỉnh) */}
      <div className="shrink-0 rounded-xl border-2 border-[#524838] bg-[#171613] px-4 py-3 text-[#F2E4C9] shadow-md">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#D8B779]">
            Tiến trình chuyển hướng chỉ đạo chiến lược (1939–1941)
          </span>
          <button
            type="button"
            onClick={onGoChapter2}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#D8B779] px-3 py-1 text-xs font-bold text-[#171613] transition hover:bg-[#E5C992]"
          >
            <span>Chuyển sang Chapter 2 · TW lần thứ 8 &amp; Việt Minh</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Dedicated Animated SVG Node Rail ABOVE the 3 cards */}
        <div className="relative mb-2 hidden md:block">
          <svg
            viewBox="0 0 1000 16"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute left-[16.6%] right-[16.6%] top-1/2 h-4 w-[66.8%] -translate-y-1/2"
          >
            <line
              x1="0"
              y1="8"
              x2="1000"
              y2="8"
              stroke="#524838"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            <motion.line
              x1="0"
              y1="8"
              x2="1000"
              y2="8"
              stroke="#D8B779"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: prefersReducedMotion ? 0.01 : 0.9,
                ease: 'easeOut',
              }}
            />
          </svg>

          <div className="relative z-10 grid grid-cols-3">
            {SHIFT_CHAIN.map((node) => (
              <div key={node.code} className="flex justify-center">
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                    node.status === 'current'
                      ? 'border-[#D8B779] bg-[#D8B779] ring-4 ring-[#D8B779]/25'
                      : node.status === 'next'
                      ? 'border-[#A83B32] bg-[#A83B32] ring-4 ring-[#A83B32]/25'
                      : 'border-[#D8B779] bg-[#24211C]'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#171613]" />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Solid Progression Cards */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {SHIFT_CHAIN.map((node, idx) => {
            const isNext = node.status === 'next';
            const isCurrent = node.status === 'current';
            return (
              <motion.div
                key={node.code}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.05 : 0.3,
                  delay: prefersReducedMotion ? 0 : idx * 0.14,
                }}
                className={`rounded-lg border p-2.5 ${
                  isCurrent
                    ? 'border-[#D8B779] bg-[#24211C] ring-1 ring-[#D8B779]/40'
                    : isNext
                    ? 'border-[#A83B32] bg-[#2C1B18]'
                    : 'border-[#524838] bg-[#24211C]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-xs font-black ${
                      isNext
                        ? 'bg-[#A83B32] text-[#F2E4C9]'
                        : 'bg-[#D8B779] text-[#171613]'
                    }`}
                  >
                    {node.code} · {node.stage}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#D8B779]">
                    {node.date}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F2E4C9]/90">
                  {node.desc}
                </p>
                <p className="mt-1 font-mono text-[10px] text-[#BFB299]">
                  {isNext ? '➔ Tiếp nối ở Chapter 2 (Đoàn Đình Huy)' : node.place}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   RESEARCH MODE TABS FOR CHAPTER 1
   ========================================================================= */
function Chapter1ResearchA() {
  const ch1 = CHAPTERS_MAP['c1'];
  const c1Events = (ch1?.eventIds ?? [])
    .map((id) => EVENTS_MAP[id])
    .filter(Boolean);

  return (
    <div className="space-y-4 text-xs leading-relaxed text-[#3A352D]">
      {ch1?.researchSections.map((sec) => (
        <div
          key={sec.heading}
          className="rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] p-4"
        >
          <h3 className="font-serif-heading text-sm font-bold text-[#1A1916]">
            {sec.heading}
          </h3>
          <p className="mt-1.5">{sec.body}</p>
        </div>
      ))}

      <div className="rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] p-4">
        <h3 className="font-serif-heading text-sm font-bold text-[#1A1916]">
          Chi tiết 5 mốc sự kiện thuộc Chapter 1
        </h3>
        <div className="mt-2.5 space-y-2.5">
          {c1Events.map((ev) => (
            <div
              key={ev.id}
              className="rounded-md border border-[#1A1916]/15 bg-[#EFE5CF] p-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-[#A83B32]">
                  {ev.dateLabel} · {ev.title}
                </span>
                <span className="font-mono text-[11px] text-[#524838]">
                  {ev.sourceIds.join(', ')}
                </span>
              </div>
              <p className="mt-1">{ev.research}</p>
              <p className="mt-1 font-semibold text-[#1A1916]">
                Ý nghĩa: <span className="font-normal">{ev.significance}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Chapter1ResearchB() {
  const scriptBlocks = [
    {
      time: '00:00–00:50 · Slide 1 (Bối cảnh thế giới)',
      text: '“Trước năm 1939, mục tiêu trước mắt của phong trào là đòi tự do, dân sinh, dân chủ bằng hình thức công khai, hợp pháp. Nhưng ngày 01/09/1939 Chiến tranh thế giới thứ hai bùng nổ: Pháp tăng đàn áp ở Đông Dương. Đến tháng 6/1940 Pháp thất bại trước Đức, và tháng 9/1940 phát xít Nhật tiến vào Đông Dương.”',
    },
    {
      time: '00:50–01:30 · Slide 2 (Việt Nam: Một cổ hai tròng)',
      text: '“Pháp không mất quyền cai trị ngay năm 1940 mà thỏa hiệp với Nhật, duy trì bộ máy thống trị đến tháng 3/1945. Nhân dân Việt Nam chịu cảnh ‘một cổ hai tròng’: vừa bị Pháp đàn áp, vơ vét theo kinh tế chỉ huy, vừa bị Nhật cướp tài nguyên, ép nhổ lúa trồng đay. Mâu thuẫn dân tộc vì thế trở nên gay gắt hơn.”',
    },
    {
      time: '01:30–02:10 · Slide 3 (Tại sao phải chuyển hướng?)',
      text: '“Độc lập dân tộc vẫn là mục tiêu chiến lược. Điều thay đổi là thứ tự ưu tiên trước mắt: từ các yêu sách dân sinh, dân chủ sang đặt giải phóng dân tộc lên hàng đầu. Phương thức chuyển trọng tâm từ hoạt động công khai, hợp pháp sang hoạt động bí mật và chuẩn bị khởi nghĩa; mặt trận chuyển từ Mặt trận Dân chủ sang Mặt trận phản đế.”',
    },
    {
      time: '02:10–02:50 · Slide 4 (Hội nghị Trung ương lần thứ 6 – 11/1939)',
      text: '“Ngày 6–9/11/1939 tại Bà Điểm, Hóc Môn, Gia Định, Hội nghị Trung ương lần thứ 6 do Tổng Bí thư Nguyễn Văn Cừ chủ trì đã đặt giải phóng dân tộc lên hàng đầu, điều chỉnh khẩu hiệu ruộng đất, chủ trương lập Mặt trận phản đế và chuyển hình thức đấu tranh. Hội nghị mở đầu chuyển hướng trong bối cảnh chiến tranh và Pháp tăng đàn áp. Nhật đến tháng 9/1940 mới vào Đông Dương, nên không phải nguyên nhân của quyết định TW lần thứ 6.”',
    },
    {
      time: '02:50–03:20 · Slide 5 (Hội nghị Trung ương lần thứ 7 – 11/1940 & chuyển giao)',
      text: '“Tháng 11/1940, Hội nghị Trung ương lần thứ 7 tiếp tục khẳng định đường lối chuyển hướng, chủ trương duy trì lực lượng du kích Bắc Sơn và thảo luận điều kiện khởi nghĩa, quyết định hoãn khởi nghĩa Nam Kỳ — dù lệnh không đến kịp. Như vậy TW lần thứ 6 mở đầu, TW lần thứ 7 tiếp tục; nhưng làm sao để hoàn chỉnh chiến lược và tập hợp toàn dân vào một mục tiêu? Xin mời bạn Đình Huy trình bày Chapter 2: Hội nghị Trung ương lần thứ 8 và Việt Minh.”',
    },
  ];

  return (
    <div className="space-y-3 text-xs leading-relaxed text-[#3A352D]">
      {scriptBlocks.map((b) => (
        <div
          key={b.time}
          className="rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] p-3.5"
        >
          <div className="font-mono font-bold text-[#A83B32]">{b.time}</div>
          <p className="mt-1">{b.text}</p>
        </div>
      ))}
    </div>
  );
}

function Chapter1ResearchC() {
  const sources = ['S01', 'S02', 'S03']
    .map((id) => SOURCES_MAP[id])
    .filter(Boolean);
  const imgs = ['ww2-1939', 'france-1940', 'ww2-context', 'nguyen-van-cu']
    .map((id) => IMAGES_MAP[id])
    .filter(Boolean);

  return (
    <div className="space-y-4 text-xs text-[#3A352D]">
      <div className="space-y-2">
        <h3 className="font-serif-heading text-sm font-bold text-[#1A1916]">
          Văn kiện &amp; tài liệu tham khảo (S01–S03)
        </h3>
        {sources.map((s) => (
          <a
            key={s.id}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between gap-2 rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] p-3 hover:border-[#A83B32]"
          >
            <div>
              <strong className="font-mono text-[#A83B32]">{s.id}</strong> —{' '}
              <span className="font-medium text-[#1A1916]">{s.label}</span>
            </div>
            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#524838]" aria-hidden="true" />
          </a>
        ))}
      </div>

      <div className="space-y-2">
        <h3 className="font-serif-heading text-sm font-bold text-[#1A1916]">
          Xuất xứ tư liệu hình ảnh sử dụng trong Chapter 1
        </h3>
        {imgs.map((img) => (
          <div
            key={img.id}
            className="rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] p-3"
          >
            <p className="font-semibold text-[#1A1916]">{img.caption}</p>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#524838]">
              <span>{img.credit}</span>
              <a
                href={img.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[#A83B32] hover:underline"
              >
                Trang nguồn <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
