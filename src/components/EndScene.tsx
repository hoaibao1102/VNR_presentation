import { ArrowRight, BookOpen, Map, RotateCcw } from 'lucide-react';
import type { SceneId } from '../types/presentation';

interface EndSceneProps {
  onJump: (scene: SceneId) => void;
}

const SUMMARY_CHAIN = [
  'Bối cảnh',
  'Chuyển hướng',
  'Đoàn kết',
  'Chuẩn bị',
  'Thời cơ',
  'Độc lập',
];

export function EndScene({ onJump }: EndSceneProps) {
  return (
    <section className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#524838] bg-[#24211C] p-6 text-center sm:p-8 lg:p-10">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#D8B779]">
        VNR202 · Nhóm 1 · Kết thúc trình bày
      </p>
      <h2 className="mt-3 font-serif-heading text-3xl font-bold text-[#F2E4C9] sm:text-5xl">
        Cảm ơn Thầy/Cô và các bạn đã lắng nghe
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#BFB299] sm:text-base">
        Thắng lợi Tháng Tám 1945 là kết quả tổng hợp của đường lối chuyển hướng đúng đắn, khối đại đoàn kết Việt Minh, sự chuẩn bị lực lượng lâu dài và khả năng nắm bắt thời cơ kịp thời.
      </p>

      {/* Summary chain */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
        {SUMMARY_CHAIN.map((step, idx) => (
          <div key={step} className="flex items-center gap-2">
            <span className="rounded-lg border border-[#D8B779]/50 bg-[#171613] px-3.5 py-2 font-serif-heading text-sm font-semibold text-[#D8B779] sm:text-base">
              {step}
            </span>
            {idx < SUMMARY_CHAIN.length - 1 && (
              <ArrowRight className="h-4 w-4 text-[#BFB299]" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => onJump('timeline')}
          className="inline-flex items-center gap-2 rounded-lg bg-[#D8B779] px-5 py-2.5 text-sm font-semibold text-[#171613] transition hover:bg-[#E5C992]"
        >
          <Map className="h-4 w-4" aria-hidden="true" />
          <span>Trở lại Timeline</span>
        </button>
        <button
          type="button"
          onClick={() => onJump('ai')}
          className="inline-flex items-center gap-2 rounded-lg border border-[#524838] bg-[#171613] px-4 py-2.5 text-sm font-medium text-[#F2E4C9] transition hover:border-[#D8B779] hover:text-[#D8B779]"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>Mở Nguồn &amp; AI Usage</span>
        </button>
        <button
          type="button"
          onClick={() => onJump('cover')}
          className="inline-flex items-center gap-2 rounded-lg border border-[#524838] bg-[#171613] px-4 py-2.5 text-sm font-medium text-[#BFB299] transition hover:border-[#D8B779] hover:text-[#F2E4C9]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Về trang bìa</span>
        </button>
      </div>
    </section>
  );
}
