import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ExternalLink, Maximize2, X, ImageOff } from 'lucide-react';
import { IMAGES_MAP } from '../data/images';
import { BuiltInSvgDiagram } from './HistoricalDiagrams';
import type { HistoricalImage } from '../types/presentation';

interface PhotoViewerProps {
  imageIds: string[];
  compact?: boolean;
  fullBleed?: boolean;
}

export function PhotoViewer({
  imageIds,
  compact = false,
  fullBleed = false,
}: PhotoViewerProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const [zoomImg, setZoomImg] = useState<HistoricalImage | null>(null);
  const [loadFailed, setLoadFailed] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setPageIndex(0);
  }, [imageIds.join(',')]);

  useEffect(() => {
    if (!zoomImg) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setZoomImg(null);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [zoomImg]);

  if (imageIds.length === 0) {
    return null;
  }

  // Group into pairs so 1 frame can display up to 2 images simultaneously
  const totalPages = Math.ceil(imageIds.length / 2);
  const safePage = pageIndex < totalPages ? pageIndex : 0;
  const visibleIds = compact
    ? [imageIds[0]]
    : imageIds.slice(safePage * 2, safePage * 2 + 2);

  const isDual = visibleIds.length === 2;

  return (
    <div
      className={`flex min-h-0 flex-col gap-2 bg-[#171613] p-3 ${
        fullBleed
          ? 'h-full w-full flex-1'
          : compact
          ? 'h-52 rounded-xl border border-[#524838]'
          : 'h-[340px] rounded-xl border border-[#524838]'
      }`}
    >
      {/* Top pagination bar when >2 images exist */}
      {!compact && totalPages > 1 && (
        <div className="flex shrink-0 items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#D8B779]">
            Bộ tư liệu ({imageIds.length} ảnh)
          </span>
          <div className="flex gap-1" role="tablist" aria-label="Chọn cặp tư liệu">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const active = idx === safePage;
              const startNum = idx * 2 + 1;
              const endNum = Math.min((idx + 1) * 2, imageIds.length);
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPageIndex(idx)}
                  className={`rounded border px-2 py-0.5 text-[11px] font-medium transition ${
                    active
                      ? 'border-[#D8B779] bg-[#D8B779] text-[#171613]'
                      : 'border-[#524838] bg-[#24211C] text-[#BFB299] hover:border-[#D8B779] hover:text-[#F2E4C9]'
                  }`}
                >
                  Ảnh {startNum === endNum ? startNum : `${startNum}–${endNum}`}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 1 or 2 images inside the frame — always object-contain (Vừa khung) */}
      <div
        className={`grid min-h-0 flex-1 gap-2.5 ${
          isDual ? 'grid-rows-2' : 'grid-rows-1'
        }`}
      >
        {visibleIds.map((id) => {
          const img = IMAGES_MAP[id];
          if (!img) return null;

          const isDiagram = img.kind === 'diagram' && img.diagramKey && !img.src;
          const hasImageError = Boolean(img.src && loadFailed[img.id]);

          return (
            <div
              key={img.id}
              className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-[#524838]/80 bg-[#24211C]"
            >
              {/* Image Canvas (object-contain, zero crop) */}
              <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#171613] p-1.5">
                {isDiagram && img.diagramKey ? (
                  <BuiltInSvgDiagram diagramKey={img.diagramKey} />
                ) : img.src && !hasImageError ? (
                  <img
                    src={img.src}
                    alt={img.alt}
                    onError={() =>
                      setLoadFailed((prev) => ({ ...prev, [img.id]: true }))
                    }
                    className="max-h-full max-w-full rounded object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-1.5 p-4 text-center text-xs text-[#BFB299]">
                    <ImageOff className="h-6 w-6 text-[#D8B779]" aria-hidden="true" />
                    <p>Không tải được tệp ảnh cục bộ.</p>
                    <a
                      href={img.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#D8B779] underline"
                    >
                      Mở nguồn gốc <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}

                {img.src && !hasImageError && (
                  <button
                    type="button"
                    onClick={() => setZoomImg(img)}
                    aria-label={`Phóng to tư liệu: ${img.caption}`}
                    className="absolute right-2 top-2 inline-flex items-center gap-1 rounded border border-[#524838] bg-[#171613]/85 px-2 py-1 text-[11px] font-medium text-[#F2E4C9] backdrop-blur-sm transition hover:border-[#D8B779] hover:text-[#D8B779]"
                  >
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    <span>Phóng to</span>
                  </button>
                )}
              </div>

              {/* Clean non-overlapping Caption & Source Footer */}
              <div className="shrink-0 border-t border-[#524838]/60 bg-[#24211C] px-3 py-1.5 text-[11px] leading-snug">
                <p className="line-clamp-2 font-medium text-[#F2E4C9]">{img.caption}</p>
                <div className="mt-0.5 flex flex-wrap items-center justify-between gap-2 text-[#BFB299]">
                  <span>{img.credit}</span>
                  <a
                    href={img.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#D8B779] underline-offset-2 hover:underline"
                  >
                    Nguồn gốc <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Zoom Dialog with focus trap / Escape close */}
      <AnimatePresence>
        {zoomImg && zoomImg.src && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.05 : 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={zoomImg.alt}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#171613]/92 p-4 md:p-8"
            onClick={() => setZoomImg(null)}
          >
            <div
              className="relative flex max-h-[92vh] max-w-5xl flex-col overflow-hidden rounded-xl border border-[#D8B779]/50 bg-[#24211C] p-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-[#D8B779]">
                  {zoomImg.credit}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setZoomImg(null)}
                  aria-label="Đóng hộp thoại phóng to"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#524838] bg-[#171613] px-3 py-1.5 text-xs text-[#F2E4C9] hover:border-[#D8B779]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Đóng (Esc)</span>
                </button>
              </div>
              <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto rounded-lg bg-[#171613] p-2">
                <img
                  src={zoomImg.src}
                  alt={zoomImg.alt}
                  className="max-h-[72vh] max-w-full object-contain"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-[#F2E4C9]">
                <p>{zoomImg.caption}</p>
                <a
                  href={zoomImg.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#D8B779] hover:underline"
                >
                  Nguồn gốc <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
