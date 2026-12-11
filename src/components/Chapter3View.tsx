import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ExternalLink,
  Shield,
  Users,
  MapPin,
  Maximize2,
  X,
  BookOpen,
  ArrowRight,
  Sparkles,
  Award,
} from 'lucide-react';
import { IMAGES_MAP } from '../data/images';
import { SOURCES_MAP } from '../data/sources';
import type { HistoricalImage, PresentationMode } from '../types/presentation';
import { ModalLayer } from './ModalLayer';
import { ArchiveImage } from './ArchiveImage';

interface Chapter3ViewProps {
  slideIndex: number;
  onSelectSlide: (slide: number) => void;
  mode: PresentationMode;
}

const C3_SLIDES = [
  {
    index: 0,
    numberLabel: '01 / 03',
    shortTitle: 'Khởi nghĩa tiêu biểu',
    duration: '00:00–01:30',
  },
  {
    index: 1,
    numberLabel: '02 / 03',
    shortTitle: 'Chuẩn bị 3 lực lượng',
    duration: '01:30–02:30',
  },
  {
    index: 2,
    numberLabel: '03 / 03',
    shortTitle: '34 chiến sĩ & Kết luận',
    duration: '02:30–04:00',
  },
];

export function Chapter3View({
  slideIndex,
  onSelectSlide,
  mode,
}: Chapter3ViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [zoomImage, setZoomImage] = useState<HistoricalImage | null>(null);
  const [activeResearchTab, setActiveResearchTab] = useState<'A' | 'B' | 'C'>('B');
  useEffect(() => setZoomImage(null), [slideIndex, mode]);

  const currentSlideInfo = C3_SLIDES[slideIndex] ?? C3_SLIDES[0];

  return (
    <section className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border-2 border-[#524838] bg-[#24211C] shadow-2xl">
      {/* CHAPTER 3 SUBHEADER BAR: Title, Presenter & Subtle 3-Slide Progress Indicator */}
      <div className="shrink-0 border-b border-[#524838] bg-[#1C1A16] px-4 py-2">
        <div className="mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Left: Chapter & Presenter Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B779]/40 bg-[#D8B779]/10 px-3 py-0.5 text-xs font-semibold text-[#D8B779]">
              <Sparkles className="h-3 w-3 text-[#A83B32]" aria-hidden="true" />
              <span>Chapter 3 · Vũ Minh Quang (SE192755)</span>
            </span>
            <span className="hidden font-mono text-xs text-[#BFB299] sm:inline">
              Mốc Timeline: <strong className="text-[#D8B779]">1944</strong>
            </span>
            <span className="rounded bg-[#524838]/40 px-2 py-0.5 font-mono text-xs text-[#BFB299]">
              {currentSlideInfo.duration}
            </span>
          </div>

          {/* Center / Right: Subtle 3-Slide Indicator (01/03, 02/03, 03/03) */}
          <div
            className="flex items-center gap-1.5 rounded-lg border border-[#524838] bg-[#24211C] p-1"
            role="tablist"
            aria-label="Chọn slide trong Chapter 3"
          >
            {C3_SLIDES.map((s) => {
              const isActive = s.index === slideIndex;
              return (
                <button
                  key={s.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${s.numberLabel}: ${s.shortTitle}`}
                  onClick={() => onSelectSlide(s.index)}
                  className={`relative flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${isActive
                    ? 'bg-[#D8B779] font-bold text-[#171613] shadow'
                    : 'text-[#BFB299] hover:bg-[#171613] hover:text-[#F2E4C9]'
                    }`}
                >
                  <span className="font-mono text-[11px]">{s.numberLabel}</span>
                  <span className="hidden md:inline">{s.shortTitle}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A83B32]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Sources citations */}
          <div className="hidden items-center gap-1 xl:flex">
            {['S02', 'S04', 'S06'].map((sid) => {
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
                <SlideOneEvents onZoom={(img) => setZoomImage(img)} />
              )}
              {slideIndex === 1 && (
                <SlideTwoPillars onZoom={(img) => setZoomImage(img)} />
              )}
              {slideIndex === 2 && (
                <SlideThreeArmy onZoom={(img) => setZoomImage(img)} />
              )}
            </motion.div>
          </AnimatePresence>
        ) : (
          /* RESEARCH MODE VIEW: Full scholarly text from Source Documents */
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4 sm:p-6 doc-scrollbar">
            <div className="mx-auto w-full max-w-5xl space-y-4">
              {/* Research Tabs */}
              <div className="flex flex-wrap items-center justify-between border-b border-[#524838]/40 pb-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-[#A83B32]" aria-hidden="true" />
                  <span className="font-serif-heading font-bold uppercase tracking-wider text-[#1A1916]">
                    Nghiên cứu chuyên sâu · Chapter 3
                  </span>
                </div>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveResearchTab('A')}
                    className={`rounded px-2.5 py-1 text-xs font-semibold ${activeResearchTab === 'A'
                      ? 'bg-[#1A1916] text-[#EFE5CF]'
                      : 'bg-[#F7F0DF] text-[#1A1916] border border-[#1A1916]/30'
                      }`}
                  >
                    Phần A: Phân tích chuyên sâu
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveResearchTab('B')}
                    className={`rounded px-2.5 py-1 text-xs font-semibold ${activeResearchTab === 'B'
                      ? 'bg-[#1A1916] text-[#EFE5CF]'
                      : 'bg-[#F7F0DF] text-[#1A1916] border border-[#1A1916]/30'
                      }`}
                  >
                    Phần B: Kịch bản 3:20 / 5:00
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveResearchTab('C')}
                    className={`rounded px-2.5 py-1 text-xs font-semibold ${activeResearchTab === 'C'
                      ? 'bg-[#1A1916] text-[#EFE5CF]'
                      : 'bg-[#F7F0DF] text-[#1A1916] border border-[#1A1916]/30'
                      }`}
                  >
                    Phần C: Nguồn kiểm chứng
                  </button>
                </div>
              </div>

              {activeResearchTab === 'A' && <ResearchTabA />}
              {activeResearchTab === 'B' && <ResearchTabB />}
              {activeResearchTab === 'C' && <ResearchTabC />}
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
                  className="rounded-md border border-[#524838] p-1 text-[#BFB299] hover:bg-[#24211C] hover:text-[#F2E4C9]"
                  aria-label="Đóng phóng to"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black/50">
                <ArchiveImage
                  src={zoomImage.src}
                  alt={zoomImage.alt}
                  className="max-h-[68vh] w-auto object-contain"
                />
              </div>
              <div className="pt-3 text-xs">
                <p className="font-medium text-[#F2E4C9]">{zoomImage.caption}</p>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-[#BFB299]">
                  <span>Nguồn: {zoomImage.credit}</span>
                  {zoomImage.sourceUrl && <a className="text-[#D8B779] underline" href={zoomImage.sourceUrl} target="_blank" rel="noreferrer">Xem nguồn gốc</a>}
                </div>
              </div>
            </motion.div>
          </ModalLayer>
        )}
    </section>
  );
}

/* =========================================================================
   SLIDE 1/3: CÁC CUỘC KHỞI NGHĨA TIÊU BIỂU (1940–1941)
   ========================================================================= */
function SlideOneEvents({ onZoom }: { onZoom: (img: HistoricalImage) => void }) {
  const events = [
    {
      id: 'bacson',
      name: 'Khởi nghĩa Bắc Sơn',
      date: '27/09/1940',
      imageId: 'bacson-1940',
      bullets: [
        'Nổ ra khi quân Pháp tại Lạng Sơn bị Nhật tiến đánh và phải rút qua Bắc Sơn.',
        'Hình thành và duy trì hạt nhân du kích Bắc Sơn, làm cơ sở phát triển Cứu quốc quân.',
      ],
      takeaway: 'Hạt nhân lực lượng vũ trang cách mạng',
    },
    {
      id: 'namky',
      name: 'Khởi nghĩa Nam Kỳ',
      date: '23/11/1940',
      imageId: 'namky-1940',
      bullets: [
        'Phong trào đấu tranh vũ trang quật khởi của nhân dân trên diện rộng tại Nam Bộ.',
        'Gắn liền với sự xuất hiện của lá cờ đỏ sao vàng; để lại bài học về tổ chức và thời cơ.',
      ],
      takeaway: 'Bài học về tổ chức và thời cơ',
    },
    {
      id: 'doluong',
      name: 'Binh biến Đô Lương',
      date: '13/01/1941',
      imageId: 'doluong-1941',
      bullets: [
        'Cuộc nổi dậy của binh lính người Việt tại Nghệ An do Đội Cung lãnh đạo.',
        'Thể hiện tinh thần phản kháng và khả năng giác ngộ trong hàng ngũ binh lính thuộc địa.',
      ],
      takeaway: 'Tinh thần đấu tranh trong hàng ngũ binh lính',
    },
  ];

  return (
    <div className="flex min-h-0 flex-1 flex-col justify-between gap-3">
      {/* Slide Header: Central Question & Titles */}
      <div className="shrink-0 space-y-1">
        <div className="inline-block rounded-md bg-[#A83B32]/10 px-2.5 py-0.5 text-xs font-bold text-[#A83B32]">
          Câu hỏi trung tâm: “Cách mạng đã chuẩn bị những gì để giành chính quyền?”
        </div>
        <h2 className="font-serif-heading text-2xl font-black uppercase tracking-tight text-[#1A1916] sm:text-3xl lg:text-[32px]">
          Các cuộc khởi nghĩa tiêu biểu (1940–1941)
        </h2>
        <p className="text-xs font-medium text-[#524838] sm:text-sm">
          Ba tiếng súng báo hiệu chuyển hướng đấu tranh vũ trang và bài học kinh nghiệm xương máu
        </p>
      </div>

      {/* 3-Column Historical Event Layout */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 md:grid-cols-3">
        {events.map((ev) => {
          const img = IMAGES_MAP[ev.imageId];
          return (
            <div
              key={ev.id}
              className="flex min-h-0 flex-col justify-between rounded-xl border border-[#1A1916]/25 bg-[#F7F0DF] p-3 shadow-sm transition hover:border-[#1A1916]/60"
            >
              {/* Event Header */}
              <div>
                <div className="flex items-center justify-between border-b border-[#1A1916]/15 pb-1.5">
                  <span className="font-mono text-xs font-bold text-[#A83B32]">
                    {ev.date}
                  </span>
                  <span className="rounded bg-[#1A1916]/5 px-1.5 py-0.5 font-mono text-[10px] text-[#524838]">
                    Sự kiện 1940–1941
                  </span>
                </div>
                <h3 className="mt-1 font-serif-heading text-base font-bold text-[#1A1916] sm:text-lg">
                  {ev.name}
                </h3>
              </div>

              {/* Authentic Source Image with Zoom */}
              {img && (
                <div className="group relative my-2 flex min-h-[190px] flex-1 w-full overflow-hidden rounded-lg border border-[#1A1916]/20 bg-[#171613]">
                  <ArchiveImage
                    src={img.src}
                    alt={img.alt}
                    className={`h-full w-full transition duration-200 group-hover:scale-105 ${
                      ev.id === 'bacson' ? 'object-contain p-1' : 'object-cover object-center'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => onZoom(img)}
                    className="absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded bg-black/75 text-white opacity-0 transition group-hover:opacity-100"
                    title="Phóng to ảnh tư liệu"
                    aria-label={`Phóng to ảnh ${ev.name}`}
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                  <div className="absolute left-1.5 top-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-mono text-[#D8B779]">
                    {img.kind === 'diagram' ? 'Lược đồ minh họa' : img.kind === 'illustration' ? 'Tranh minh họa' : 'Ảnh minh họa · chưa xác minh'}
                  </div>
                </div>
              )}

              {/* Explanatory Bullet Points */}
              <ul className="space-y-1.5 text-xs leading-relaxed text-[#3A352D]">
                {ev.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-1.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A83B32]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {/* Event Takeaway Badge */}
              <div className="mt-2 rounded-md border border-[#A83B32]/30 bg-[#A83B32]/10 px-2.5 py-1 text-center text-[11px] font-bold text-[#A83B32]">
                {ev.takeaway}
              </div>
            </div>
          );
        })}
      </div>

      {/* Slide Takeaway Banner */}
      <div className="shrink-0 rounded-lg border-l-4 border-[#A83B32] bg-[#E4D6B8] px-4 py-2 text-xs font-medium text-[#1A1916] sm:text-sm">
        <strong className="font-bold text-[#A83B32]">Bài học lịch sử: </strong>
        Chưa giành thắng lợi, nhưng để lại kinh nghiệm quý báu về tổ chức, lực lượng và thời cơ khởi nghĩa.
      </div>
    </div>
  );
}

/* =========================================================================
   SLIDE 2/3: CHUẨN BỊ BA LOẠI LỰC LƯỢNG VÀ ĐIỀU KIỆN (1941–1944)
   ========================================================================= */
function SlideTwoPillars({ onZoom }: { onZoom: (img: HistoricalImage) => void }) {
  const cuuQuocImg = IMAGES_MAP['cuuquoc'];

  return (
    <div className="flex min-h-0 flex-1 flex-col justify-between gap-3">
      {/* Slide Header */}
      <div className="shrink-0 space-y-1">
        <div className="inline-block rounded-md bg-[#A83B32]/10 px-2.5 py-0.5 text-xs font-bold text-[#A83B32]">
          Xây dựng thực lực chủ quan (1941–1944)
        </div>
        <h2 className="font-serif-heading text-2xl font-black uppercase tracking-tight text-[#1A1916] sm:text-3xl lg:text-[32px]">
          Chuẩn bị ba loại lực lượng và điều kiện
        </h2>
        <p className="text-xs font-medium text-[#524838] sm:text-sm">
          Ba trụ cột hữu cơ tạo nền tảng vững chắc cho khởi nghĩa vũ trang giành chính quyền
        </p>
      </div>

      {/* 3-Pillar Relational Cards Layout */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 md:grid-cols-3">
        {/* Pillar 1: Lực lượng chính trị */}
        <div className="flex min-h-0 flex-col justify-between rounded-xl border border-[#1A1916]/25 bg-[#F7F0DF] p-3 shadow-sm">
          <div>
            <div className="flex items-center gap-2 border-b border-[#1A1916]/15 pb-1.5 text-[#A83B32]">
              <Users className="h-4 w-4" aria-hidden="true" />
              <h3 className="font-serif-heading text-base font-bold text-[#1A1916]">
                1. Lực lượng chính trị
              </h3>
            </div>
            <p className="mt-1 text-[11px] font-semibold text-[#524838]">
              Nền tảng quần chúng có tổ chức
            </p>

            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#3A352D]">
              <li className="flex items-start gap-1.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A83B32]" />
                <span>
                  <strong>Mặt trận Việt Minh</strong> (19/5/1941) và các Hội Cứu quốc (công nhân, nông dân, thanh niên, phụ nữ).
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A83B32]" />
                <span>
                  Tập hợp rộng rãi mọi tầng lớp yêu nước, xây dựng quần chúng thành lực lượng hành động có kỷ luật.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A83B32]" />
                <span>
                  Tuyên truyền qua <strong>Báo Cứu quốc</strong>, cơ quan của Tổng bộ Việt Minh (số đầu 25/01/1942).
                </span>
              </li>
            </ul>
          </div>

          {cuuQuocImg && (
            <div
              className="group relative my-2 flex min-h-[160px] flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-[#1A1916]/20 bg-[#171613]"
              onClick={() => onZoom(cuuQuocImg)}
            >
              <ArchiveImage
                src={cuuQuocImg.src}
                alt={cuuQuocImg.alt}
                className="h-full w-full object-contain p-1 transition duration-200 group-hover:scale-105"
              />
              <div className="absolute bottom-1 right-1 rounded bg-black/75 px-1.5 py-0.5 text-[9px] font-mono text-[#D8B779]">
                Hiện vật Báo Cứu quốc 1942
              </div>
            </div>
          )}

          <div className="mt-1 rounded-md border border-[#A83B32]/30 bg-[#A83B32]/10 px-2 py-1 text-center text-[11px] font-bold text-[#A83B32]">
            Nền tảng quần chúng của cách mạng
          </div>
        </div>

        {/* Pillar 2: Lực lượng vũ trang */}
        <div className="flex min-h-0 flex-col justify-between rounded-xl border border-[#1A1916]/25 bg-[#F7F0DF] p-3 shadow-sm">
          <div>
            <div className="flex items-center gap-2 border-b border-[#1A1916]/15 pb-1.5 text-[#A83B32]">
              <Shield className="h-4 w-4" aria-hidden="true" />
              <h3 className="font-serif-heading text-base font-bold text-[#1A1916]">
                2. Lực lượng vũ trang
              </h3>
            </div>
            <p className="mt-1 text-[11px] font-semibold text-[#524838]">
              Lực lượng nòng cốt hỗ trợ đấu tranh
            </p>

            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#3A352D]">
              <li className="flex items-start gap-1.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A83B32]" />
                <span>
                  <strong>Nhánh Bắc Sơn:</strong> từ du kích Bắc Sơn (1940) phát triển thành <strong>Cứu quốc quân</strong> (từ 1941).
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A83B32]" />
                <span>
                  <strong>Nhánh Cao Bằng:</strong> thành lập <strong>Đội Việt Nam Tuyên truyền Giải phóng quân</strong> (22/12/1944).
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A83B32]" />
                <span>
                  Nguyên tắc: <em>Chính trị trọng hơn quân sự</em>; vũ trang hỗ trợ chính trị, không tách rời quần chúng.
                </span>
              </li>
            </ul>
          </div>

          <div className="my-2 rounded-lg border border-[#1A1916]/15 bg-[#E4D6B8] p-2.5 text-xs">
            <span className="font-bold text-[#A83B32]">Hợp nhất ngày 15/5/1945: </span>
            <span className="text-[#3A352D]">
              Cứu quốc quân và Đội VNTTGPQ hợp nhất thành Việt Nam Giải phóng quân.
            </span>
          </div>

          <div className="mt-1 rounded-md border border-[#A83B32]/30 bg-[#A83B32]/10 px-2 py-1 text-center text-[11px] font-bold text-[#A83B32]">
            Lực lượng nòng cốt hỗ trợ đấu tranh
          </div>
        </div>

        {/* Pillar 3: Căn cứ địa cách mạng */}
        <div className="flex min-h-0 flex-col justify-between rounded-xl border border-[#1A1916]/25 bg-[#F7F0DF] p-3 shadow-sm">
          <div>
            <div className="flex items-center gap-2 border-b border-[#1A1916]/15 pb-1.5 text-[#A83B32]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <h3 className="font-serif-heading text-base font-bold text-[#1A1916]">
                3. Căn cứ địa cách mạng
              </h3>
            </div>
            <p className="mt-1 text-[11px] font-semibold text-[#524838]">
              Không gian sinh tồn và phát triển
            </p>

            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#3A352D]">
              <li className="flex items-start gap-1.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A83B32]" />
                <span>
                  Hai địa bàn tiêu biểu: <strong>Bắc Sơn – Võ Nhai</strong> và <strong>Cao Bằng</strong>.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A83B32]" />
                <span>
                  Cuối năm 1943, các tuyến đường “Nam tiến” nối liền thông tin liên lạc giữa hai khu căn cứ.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A83B32]" />
                <span>
                  Nơi bảo vệ cán bộ, đào tạo lý luận, quân sự, duy trì tổ chức và dự trữ hậu cần cách mạng.
                </span>
              </li>
            </ul>
          </div>

          {/* Historical Distinction Alert */}
          <div className="my-2 rounded-lg border border-[#A83B32]/30 bg-[#E4D6B8] p-2 text-[11px] leading-tight text-[#1A1916]">
            <strong className="text-[#A83B32]">Lưu ý lịch sử: </strong>
            Giai đoạn 1941–1944 là các căn cứ địa cách mạng; <em>Khu giải phóng Việt Bắc</em> đến ngày <strong>04/06/1945</strong> mới chính thức thành lập.
          </div>

          <div className="mt-1 rounded-md border border-[#A83B32]/30 bg-[#A83B32]/10 px-2 py-1 text-center text-[11px] font-bold text-[#A83B32]">
            Điều kiện duy trì và phát triển cách mạng
          </div>
        </div>
      </div>

      {/* Relational Synthesis Diagram Banner */}
      <div className="shrink-0 rounded-lg border border-[#A83B32]/30 bg-[#E4D6B8] px-4 py-2 text-xs text-[#1A1916] sm:text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <strong className="font-bold text-[#A83B32]">Mối quan hệ hữu cơ: </strong>
            Lực lượng chính trị, lực lượng vũ trang và căn cứ địa bổ trợ chặt chẽ cho nhau.
          </div>
          <div className="flex items-center gap-1 font-mono text-xs font-semibold text-[#A83B32]">
            <span>Chính trị (Nền tảng)</span>
            <span>⟷</span>
            <span>Vũ trang (Nòng cốt)</span>
            <span>⟷</span>
            <span>Căn cứ địa (Không gian)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SLIDE 3/3: THÀNH LẬP ĐỘI VIỆT NAM TUYÊN TRUYỀN GIẢI PHÓNG QUÂN (22/12/1944)
   ========================================================================= */
function SlideThreeArmy({ onZoom }: { onZoom: (img: HistoricalImage) => void }) {
  const armyImg = IMAGES_MAP['vnttgpq-doc1'] || IMAGES_MAP['army-1944'];

  return (
    <div className="flex min-h-0 flex-1 flex-col justify-between gap-3">
      {/* Slide Header */}
      <div className="shrink-0 space-y-1">
        <div className="inline-block rounded-md bg-[#A83B32]/10 px-2.5 py-0.5 text-xs font-bold text-[#A83B32]">
          Dấu mốc xây dựng lực lượng vũ trang (22/12/1944)
        </div>
        <h2 className="font-serif-heading text-2xl font-black uppercase tracking-tight text-[#1A1916] sm:text-3xl lg:text-[32px]">
          Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân
        </h2>
        <p className="text-xs font-medium text-[#524838] sm:text-sm">
          Bước phát triển của lực lượng vũ trang chủ lực, góp phần tạo nền tảng quan trọng cho Tổng khởi nghĩa.
        </p>
      </div>

      {/* Two-Pane Editorial Layout: Left Photo & Metrics, Right Chapter Synthesis */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 lg:grid-cols-12">
        {/* LEFT PANE (6 cols): Featured Image + Numbers + Initial Victories */}
        <div className="flex min-h-0 flex-col justify-between rounded-xl border border-[#1A1916]/25 bg-[#F7F0DF] p-3 shadow-sm lg:col-span-6">
          {/* Two Prominent Numerical Badges */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-[#A83B32]/30 bg-[#A83B32]/10 p-2 text-center">
              <span className="block font-mono text-xl font-black text-[#A83B32] sm:text-2xl">
                22/12/1944
              </span>
              <span className="text-[11px] font-semibold text-[#1A1916]">
                Rừng Trần Hưng Đạo, Cao Bằng
              </span>
            </div>
            <div className="rounded-lg border border-[#1A1916]/20 bg-[#E4D6B8] p-2 text-center">
              <span className="block font-mono text-xl font-black text-[#1A1916] sm:text-2xl">
                34 CHIẾN SĨ
              </span>
              <span className="text-[11px] font-semibold text-[#524838]">
                Hoàng Sâm (ĐTr) · Xích Thắng (CTV)
              </span>
            </div>
          </div>

          {/* Authentic Document Photo */}
          {armyImg && (
            <div
              className="group relative my-2 flex min-h-[210px] flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-[#1A1916]/20 bg-[#171613]"
              onClick={() => onZoom(armyImg)}
            >
              <ArchiveImage
                src={armyImg.src}
                alt={armyImg.alt}
                className="h-full w-full object-cover object-[50%_30%] transition duration-200 group-hover:scale-105"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onZoom(armyImg);
                }}
                className="absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded bg-black/75 text-white opacity-0 transition group-hover:opacity-100"
                title="Phóng to ảnh tư liệu"
                aria-label="Phóng to ảnh Việt Nam Giải phóng quân tại Tân Trào"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
              <div className="absolute left-1.5 top-1.5 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-mono text-[#D8B779]">
                Tân Trào · 16/8/1945
              </div>
            </div>
          )}
          {armyImg && (
            <p className="mb-1 text-[11px] leading-snug text-[#524838]">
              Ảnh lễ xuất phát của Việt Nam Giải phóng quân; không phải ảnh lễ thành lập Đội ngày 22/12/1944.{' '}
              <a className="font-semibold underline" href={armyImg.sourceUrl} target="_blank" rel="noreferrer">Xem nguồn ảnh</a>
            </p>
          )}

          {/* Historical Facts & Two First Victories */}
          <div className="space-y-1.5 text-xs text-[#3A352D]">
            <p>
              • Thành lập theo chỉ thị của <strong>Hồ Chí Minh</strong>, do đồng chí <strong>Võ Nguyên Giáp</strong> trực tiếp tổ chức và chỉ huy.
            </p>
            <p>
              • Đánh thắng hai trận đầu giòn giã tại <strong>Phai Khắt</strong> (25/12) và <strong>Nà Ngần</strong> (26/12/1944).
            </p>
            <p className="font-semibold text-[#A83B32]">
              • Tổ chức tiền thân của Quân đội nhân dân Việt Nam.
            </p>
          </div>

          {/* Central Analytical Question */}
          <div className="mt-2 rounded-lg border-l-4 border-[#A83B32] bg-[#E4D6B8] p-2 text-xs">
            <span className="font-bold text-[#A83B32]">Tại sao 34 người mang ý nghĩa lịch sử lớn? </span>
            <span className="text-[#1A1916]">
              Đặt nền móng cho lực lượng quân sự chủ lực có tổ chức, mục tiêu chính trị và khả năng phát triển.
            </span>
          </div>
        </div>

        {/* RIGHT PANE (6 cols): Synthesis of Chapter 3 & Transition to Chapter 4 */}
        <div className="flex min-h-0 flex-col justify-between rounded-xl border border-[#1A1916]/25 bg-[#F7F0DF] p-3 shadow-sm lg:col-span-6">
          <div>
            <div className="flex items-center gap-2 border-b border-[#1A1916]/15 pb-1.5 text-[#A83B32]">
              <Award className="h-4 w-4" aria-hidden="true" />
              <h3 className="font-serif-heading text-base font-bold text-[#1A1916]">
                Tổng kết: Cách mạng đã chuẩn bị những gì?
              </h3>
            </div>

            <div className="mt-2 space-y-1.5 text-xs">
              <div className="flex items-start gap-2 rounded-md bg-[#EFE5CF] p-2">
                <span className="font-bold text-[#A83B32]">1. Đường lối:</span>
                <span className="text-[#3A352D]">Chuyển hướng chiến lược đúng đắn tại TW lần thứ 6, TW lần thứ 7 và hoàn chỉnh tại TW lần thứ 8.</span>
              </div>
              <div className="flex items-start gap-2 rounded-md bg-[#EFE5CF] p-2">
                <span className="font-bold text-[#A83B32]">2. Lực lượng chính trị:</span>
                <span className="text-[#3A352D]">Khối đại đoàn kết toàn dân thông qua Mặt trận Việt Minh.</span>
              </div>
              <div className="flex items-start gap-2 rounded-md bg-[#EFE5CF] p-2">
                <span className="font-bold text-[#A83B32]">3. Lực lượng vũ trang:</span>
                <span className="text-[#3A352D]">Cứu quốc quân và Đội VNTTGPQ phát triển song song, hợp nhất thành Việt Nam Giải phóng quân (15/5/1945).</span>
              </div>
              <div className="flex items-start gap-2 rounded-md bg-[#EFE5CF] p-2">
                <span className="font-bold text-[#A83B32]">4. Căn cứ địa & Điều kiện:</span>
                <span className="text-[#3A352D]">Bắc Sơn – Võ Nhai, Cao Bằng; mạng lưới cán bộ, báo chí và liên lạc thông suốt.</span>
              </div>
            </div>
          </div>

          {/* Cause-and-Effect Revolutionary Formula */}
          <div className="my-2 rounded-lg border border-[#A83B32]/30 bg-[#E4D6B8] p-2.5 text-center text-xs">
            <div className="font-mono font-bold text-[#A83B32]">
              Sự chuẩn bị lực lượng ➔ Thực lực cách mạng
            </div>
            <div className="mt-0.5 font-semibold text-[#1A1916]">
              Thực lực chủ quan + Thời cơ khách quan ➔ Khả năng Tổng khởi nghĩa
            </div>
          </div>

          {/* Transition to Chapter 4 (Hoàng Quốc Thịnh) */}
          <div className="rounded-lg border-2 border-[#A83B32] bg-[#A83B32]/10 p-2.5 text-xs text-[#1A1916]">
            <div className="flex items-center gap-1 font-bold text-[#A83B32]">
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Chuyển tiếp sang Chapter 4 (Hoàng Quốc Thịnh):</span>
            </div>
            <p className="mt-1 font-medium leading-relaxed">
              “Đêm 09/03/1945 – Nhật đảo chính Pháp. Cách mạng chuyển sang một giai đoạn mới: Cao trào kháng Nhật cứu nước.”
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   RESEARCH MODE TABS: Full Scholarly Text from Source Documents
   ========================================================================= */
function ResearchTabA() {
  return (
    <div className="space-y-4 text-xs leading-relaxed text-[#3A352D]">
      <div className="rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] p-4">
        <h3 className="font-serif-heading text-sm font-bold text-[#1A1916]">
          1. Phạm vi và luận điểm trung tâm
        </h3>
        <p className="mt-1">
          Bám sát Chương I, mục II.3, tiểu mục b của Giáo trình Lịch sử Đảng Cộng sản Việt Nam (Bộ GD&ĐT, NXB Chính trị quốc gia Sự thật, 2021). Trọng tâm là từ các cuộc nổi dậy năm 1940–1941 đến quá trình xây dựng thực lực trước ngày 9/3/1945; mốc hợp nhất tháng 5/1945 cho thấy lực lượng tiếp tục phát triển.
        </p>
        <p className="mt-1 font-semibold text-[#A83B32]">
          Câu hỏi xuyên suốt: Cách mạng đã chuẩn bị những gì để giành chính quyền?
        </p>
        <p className="mt-1">
          Trả lời: chuẩn bị đường lối và tổ chức lãnh đạo, lực lượng chính trị quần chúng, lực lượng vũ trang, căn cứ địa và các điều kiện bảo đảm như cán bộ, tuyên truyền, liên lạc. Ba trụ cột trực tiếp theo phân công là chính trị, vũ trang và căn cứ địa.
        </p>
      </div>

      <div className="rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] p-4">
        <h3 className="font-serif-heading text-sm font-bold text-[#1A1916]">
          2. Ba cuộc khởi nghĩa mở đầu (1940–1941)
        </h3>
        <p className="mt-1">
          <strong>Khởi nghĩa Bắc Sơn (27/9/1940):</strong> Quân Pháp tại Lạng Sơn bị Nhật tiến đánh rút qua Bắc Sơn. Nhân dân nổi dậy, chiếm đồn Mỏ Nhài. Dù bị đàn áp, đội du kích Bắc Sơn được duy trì, làm cơ sở phát triển Cứu quốc quân.
        </p>
        <p className="mt-1">
          <strong>Khởi nghĩa Nam Kỳ (23/11/1940):</strong> Phong trào quần chúng quật khởi tại Nam Bộ. Cờ đỏ sao vàng xuất hiện. Trung ương chủ trương hoãn nhưng lệnh không tới kịp. Tổn thất lớn cho thấy bài học sâu sắc về thời cơ và giữ gìn lực lượng.
        </p>
        <p className="mt-1">
          <strong>Binh biến Đô Lương (13/1/1941):</strong> Cuộc nổi dậy của binh lính người Việt do Đội Cung lãnh đạo tại Nghệ An. Cho thấy mâu thuẫn âm ỉ và tinh thần yêu nước trong hàng ngũ binh lính thuộc địa.
        </p>
      </div>

      <div className="rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] p-4">
        <h3 className="font-serif-heading text-sm font-bold text-[#1A1916]">
          3. Chuẩn bị ba trụ cột và sự ra đời Đội VNTTGPQ
        </h3>
        <p className="mt-1">
          <strong>Lực lượng chính trị:</strong> Mặt trận Việt Minh tổ chức các hội Cứu quốc. Lực lượng chính trị là nền tảng, tạo khả năng huy động đông đảo nhân dân, gây sức ép toàn diện lên bộ máy cai trị.
        </p>
        <p className="mt-1">
          <strong>Lực lượng vũ trang:</strong> Nhánh Bắc Sơn – Võ Nhai phát triển từ du kích Bắc Sơn thành Cứu quốc quân; tại Cao Bằng, Đội Việt Nam Tuyên truyền Giải phóng quân ra đời ngày 22/12/1944 với 34 chiến sĩ. Hai lực lượng hợp nhất ngày 15/5/1945 thành Việt Nam Giải phóng quân. Quá trình xây dựng lực lượng vũ trang, cùng với lực lượng chính trị và căn cứ địa, tạo nền tảng quan trọng cho Tổng khởi nghĩa.
        </p>
        <p className="mt-1">
          <strong>Căn cứ địa:</strong> Bắc Sơn – Võ Nhai và Cao Bằng. Không gian an toàn duy trì và kết nối phong trào (tuyến Nam tiến cuối 1943). Lưu ý lịch sử: Khu giải phóng Việt Bắc đến 04/06/1945 mới thành lập.
        </p>
      </div>
    </div>
  );
}

function ResearchTabB() {
  return (
    <div className="space-y-3 text-xs leading-relaxed text-[#3A352D]">
      <div className="rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] p-3.5">
        <div className="font-mono font-bold text-[#A83B32]">Slide 1 · Dẫn nhập</div>
        <p className="mt-1">
          “Tiếp nối phần của bạn Huy về Hội nghị Trung ương lần thứ 8 và sự ra đời của Việt Minh, em xin trình bày quá trình biến chủ trương giải phóng dân tộc thành lực lượng thực tế. Câu hỏi đặt ra là: trước khi có thể giành chính quyền vào tháng Tám năm 1945, cách mạng đã chuẩn bị những gì? Để trả lời, em sẽ đi qua ba cuộc nổi dậy tiêu biểu, ba mặt chuẩn bị quan trọng và sự ra đời của Đội Việt Nam Tuyên truyền Giải phóng quân.”
        </p>
      </div>

      <div className="rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] p-3.5">
        <div className="font-mono font-bold text-[#A83B32]">Slide 1 · Ba cuộc nổi dậy · 0:00–1:10 / 0:00–1:35</div>
        <p className="mt-1">
          “Tháng 9 năm 1940, Nhật tiến vào Đông Dương nhưng bộ máy cai trị của Pháp vẫn tồn tại. Trong bối cảnh đó, ngày 27/9/1940, khởi nghĩa Bắc Sơn nổ ra khi quân Pháp rút chạy. Dù bị đàn áp, du kích Bắc Sơn vẫn được duy trì và phát triển thành Cứu quốc quân. Ngày 23/11/1940, khởi nghĩa Nam Kỳ diễn ra rộng lớn, gắn với lá cờ đỏ sao vàng nhưng tổn thất nặng nề do thời cơ chưa chín muồi. Ngày 13/1/1941, binh biến Đô Lương do Đội Cung lãnh đạo thể hiện tinh thần phản kháng của binh lính người Việt. Cả ba chưa giành thắng lợi, nhưng đem lại kinh nghiệm vô giá về tổ chức và thời cơ.”
        </p>
      </div>

      <div className="rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] p-3.5">
        <div className="font-mono font-bold text-[#A83B32]">Slide 2 · Ba loại lực lượng và điều kiện · 1:10–2:20 / 1:35–3:20</div>
        <p className="mt-1">
          “Sau TW lần thứ 8, Mặt trận Việt Minh và các Hội Cứu quốc tiếp tục xây dựng lực lượng chính trị. Về vũ trang, du kích Bắc Sơn phát triển thành Cứu quốc quân; ở Cao Bằng, Đội Việt Nam Tuyên truyền Giải phóng quân phát triển theo một nhánh khác, bên cạnh các đội tự vệ, du kích địa phương. Cách mạng xây dựng các căn cứ Bắc Sơn – Võ Nhai và Cao Bằng, kết nối qua các tuyến Nam tiến cuối năm 1943. Lực lượng chính trị, vũ trang và căn cứ địa bổ trợ nhau.”
        </p>
      </div>

      <div className="rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] p-3.5">
        <div className="font-mono font-bold text-[#A83B32]">Slide 3 · Đội VNTTGPQ và chuyển tiếp · 2:20–3:20 / 3:20–5:00</div>
        <p className="mt-1">
          “Ngày 22/12/1944, Đội Việt Nam Tuyên truyền Giải phóng quân ra đời với 34 chiến sĩ và giành hai thắng lợi đầu tại Phai Khắt, Nà Ngần. Đến ngày 15/5/1945, Đội hợp nhất với Cứu quốc quân thành Việt Nam Giải phóng quân. Cùng với lực lượng chính trị và căn cứ địa, quá trình này tạo nền tảng quan trọng cho Tổng khởi nghĩa. Trở lại bước ngoặt ngày 9/3/1945, Nhật đảo chính Pháp đã làm tình hình thay đổi ra sao? Em xin mời bạn Thịnh trình bày Chapter 4.”
        </p>
      </div>
    </div>
  );
}

function ResearchTabC() {
  return (
    <div className="space-y-2.5 text-xs text-[#3A352D]">
      <div className="rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] p-3">
        <strong className="text-[#1A1916]">[1] Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2021)</strong>
        <p className="text-[11px] text-[#524838]">Bộ Giáo dục và Đào tạo, NXB Chính trị quốc gia Sự thật, Chương I, II.3.b.</p>
      </div>
      <div className="rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] p-3">
        <strong className="text-[#1A1916]">[2] Tư liệu Văn kiện Đảng</strong>
        <p className="text-[11px] text-[#524838]">Lịch sử tư tưởng quân sự Việt Nam, tập 3 (1858–1945) & tập 5 (Tổng luận).</p>
      </div>
      <div className="rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] p-3">
        <strong className="text-[#1A1916]">[3] Bảo tàng Lịch sử Quốc gia</strong>
        <p className="text-[11px] text-[#524838]">Tư liệu chuyên đề: Binh biến Đô Lương (13/1/1941) và Thành lập Mặt trận Việt Minh.</p>
      </div>
      <div className="rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] p-3">
        <strong className="text-[#1A1916]">[4] Báo Quân đội nhân dân</strong>
        <p className="text-[11px] text-[#524838]">
          Hồ sơ sự kiện: Nơi ra đời Đội Việt Nam Tuyên truyền Giải phóng quân và{' '}
          <a
            href="https://www.qdnd.vn/ho-so-su-kien/70-nam-cach-mang-thang-tam-va-quoc-khanh-2-9/chuan-bi-luc-luong-trong-tong-khoi-nghia-259509"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[#A83B32] underline"
          >
            Chuẩn bị lực lượng trong Tổng khởi nghĩa (mốc hợp nhất 15/5/1945)
          </a>.
        </p>
      </div>
    </div>
  );
}
