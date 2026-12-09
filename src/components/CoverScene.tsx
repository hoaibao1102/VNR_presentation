import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Maximize, Play, Sparkles } from 'lucide-react';
import type { DurationMode, SceneId } from '../types/presentation';

interface CoverSceneProps {
  durationMode: DurationMode;
  onStart: () => void;
  onJump: (scene: SceneId) => void;
  onToggleFullscreen: () => void;
}

export function CoverScene({
  durationMode,
  onStart,
  onJump,
  onToggleFullscreen,
}: CoverSceneProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Trang bìa thuyết trình"
      className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border-2 border-[#524838] bg-[#EFE5CF] text-[#1A1916] shadow-2xl"
    >
      {/* 2x2 Editorial Checkerboard Grid matching reference layout */}
      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-2 lg:grid-rows-[minmax(0,1fr)_minmax(0,1fr)]">
        {/* Top-Left: Emblem + Presented By + Main Title */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.4 }}
          className="flex min-h-0 flex-col justify-between border-b border-[#1A1916]/30 p-5 sm:p-6 lg:border-r lg:p-7"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1A1916] bg-[#EFE5CF] text-[#5C4626]"
            >
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="rounded-full border border-[#1A1916] px-5 py-1.5 text-sm font-medium tracking-wide text-[#1A1916]">
              Presented by: Nhóm 1 · VNR202
            </span>
          </div>

          <div className="my-3">
            <h1 className="font-serif-heading text-2xl font-extrabold uppercase leading-[1.12] tracking-tight text-[#1A1916] sm:text-3xl xl:text-[42px]">
              Phong trào giải phóng dân tộc
              <span className="mt-1 block text-[#A83B32]">1939–1945</span>
            </h1>
            <div className="mt-3 h-[2px] w-full max-w-md bg-[#1A1916]" />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1A1916] px-5 py-2.5 text-sm font-semibold text-[#EFE5CF] transition hover:bg-[#A83B32]"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Bắt đầu thuyết trình</span>
            </button>
            <button
              type="button"
              onClick={() => onJump('timeline')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#1A1916] bg-transparent px-4 py-2.5 text-sm font-semibold text-[#1A1916] transition hover:bg-[#1A1916]/10"
            >
              <span>Mở Timeline</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#1A1916]/50 px-3.5 py-2.5 text-xs font-medium text-[#1A1916] transition hover:border-[#1A1916] hover:bg-[#1A1916]/10"
            >
              <Maximize className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Toàn màn hình (F)</span>
            </button>
          </div>
        </motion.div>

        {/* Top-Right: Archival Declaration Photo */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.45, delay: 0.08 }}
          className="relative min-h-[220px] overflow-hidden border-b border-[#1A1916]/30 bg-[#171613]"
        >
          <img
            src="/assets/history/declaration.jpg"
            alt="Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập ngày 02/09/1945"
            className="h-full w-full object-cover object-top grayscale contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171613]/75 via-transparent to-transparent" />
          <span className="absolute bottom-3 left-3 rounded border border-[#D8B779]/40 bg-[#171613]/85 px-2.5 py-1 font-mono text-[11px] text-[#F2E4C9]">
            Tư liệu: Tuyên ngôn Độc lập (02/09/1945) · Wikimedia Commons
          </span>
        </motion.div>

        {/* Bottom-Left: Archival Crowd Photo */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.45, delay: 0.14 }}
          className="relative min-h-[220px] overflow-hidden border-b border-[#1A1916]/30 bg-[#171613] lg:border-b-0 lg:border-r"
        >
          <img
            src="/assets/history/august-crowd.jpg"
            alt="Nhân dân tham gia phong trào giành chính quyền tháng 8/1945"
            className="h-full w-full object-cover grayscale contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171613]/75 via-transparent to-transparent" />
          <span className="absolute bottom-3 left-3 rounded border border-[#D8B779]/40 bg-[#171613]/85 px-2.5 py-1 font-mono text-[11px] text-[#F2E4C9]">
            Tư liệu: Nhân dân giành chính quyền tháng 8/1945 · Bảo tàng LSQG
          </span>
        </motion.div>

        {/* Bottom-Right: Editorial Subtitle & Thesis */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.4, delay: 0.18 }}
          className="flex flex-col justify-center p-6 sm:p-8 lg:p-10"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#A83B32]">
            Hành trình đến Độc lập · Câu hỏi xuyên suốt
          </p>
          <h2 className="mt-2 font-serif-heading text-xl font-extrabold uppercase leading-snug text-[#1A1916] sm:text-2xl xl:text-[28px]">
            Từ chuyển hướng chiến lược đến thắng lợi của Cách mạng Tháng Tám
          </h2>
          <div className="mt-3 h-[2px] w-full max-w-md bg-[#1A1916]" />

          <p className="mt-4 text-sm leading-relaxed text-[#3A352D] sm:text-base">
            <strong>Luận điểm:</strong> Sự thay đổi hoàn cảnh quốc tế kết hợp với chuyển hướng chiến lược, tổ chức lực lượng, vận động quần chúng và nắm bắt thời cơ.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#524838]">
            <span>
              Thời lượng:{' '}
              <strong className="text-[#1A1916]">
                {durationMode === '25m' ? 'Bản chuẩn 25 phút' : 'Bản mở rộng 40 phút'}
              </strong>
            </span>
            <span>·</span>
            <span>6 thành viên · 32 mốc sự kiện</span>
            <span>·</span>
            <span>Phím ←/→ chuyển slide</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
