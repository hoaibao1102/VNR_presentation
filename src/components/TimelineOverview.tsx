import { useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { CHAPTERS_MAP } from '../data/chapters';
import { EVENTS_MAP, HISTORICAL_EVENTS, MAJOR_MILESTONES } from '../data/events';
import { SOURCES_MAP } from '../data/sources';
import type { PresentationMode, SceneId } from '../types/presentation';
import { PhotoViewer } from './PhotoViewer';

interface TimelineOverviewProps {
  selectedEventId: string;
  mode: PresentationMode;
  onSelectEvent: (eventId: string) => void;
  onOpenChapter: (chapterId: SceneId, eventId: string) => void;
}

export function TimelineOverview({
  selectedEventId,
  mode,
  onSelectEvent,
  onOpenChapter,
}: TimelineOverviewProps) {
  const activeEvent = EVENTS_MAP[selectedEventId] ?? HISTORICAL_EVENTS[0];
  const [activeMajorId, setActiveMajorId] = useState<string>(activeEvent.majorId);

  const subEvents = HISTORICAL_EVENTS.filter((e) => e.majorId === activeMajorId);
  const currentMajor = MAJOR_MILESTONES.find((m) => m.id === activeMajorId) ?? MAJOR_MILESTONES[0];
  const targetChapter = CHAPTERS_MAP[activeEvent.chapterId];

  const handleMajorClick = (majorId: string, defaultEventId: string) => {
    setActiveMajorId(majorId);
    onSelectEvent(defaultEventId);
  };

  return (
    <section className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden rounded-2xl border border-[#524838] bg-[#24211C] p-4 lg:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#D8B779]">
            Trục thời gian tổng thể · 7 mốc lớn &amp; 32 sự kiện
          </p>
          <h2 className="mt-1 font-serif-heading text-2xl font-bold text-[#F2E4C9] sm:text-3xl">
            1939 → 1945: Từ chuyển hướng đến Độc lập
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onOpenChapter('c1', 'ww2')}
          className="inline-flex items-center gap-2 rounded-lg bg-[#D8B779] px-4 py-2 text-sm font-semibold text-[#171613] transition hover:bg-[#E5C992]"
        >
          <span>Bắt đầu Chapter 1</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* 7 Major Milestones Strip */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {MAJOR_MILESTONES.map((m) => {
          const isCurrent = m.id === activeMajorId;
          const count = HISTORICAL_EVENTS.filter((e) => e.majorId === m.id).length;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => handleMajorClick(m.id, m.defaultEventId)}
              className={`rounded-xl border p-3 text-left transition ${
                isCurrent
                  ? 'border-[#D8B779] bg-[#D8B779]/15'
                  : 'border-[#524838] bg-[#171613] hover:border-[#D8B779]/60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-bold text-[#D8B779]">
                  {m.label}
                </span>
                <span className="rounded bg-[#24211C] px-1.5 py-0.5 font-mono text-[10px] text-[#BFB299]">
                  {count}
                </span>
              </div>
              <div className="mt-1 text-xs font-medium text-[#F2E4C9]">
                {m.sublabel}
              </div>
            </button>
          );
        })}
      </div>

      {/* Sub-events list + Detail panel */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Sub-events of selected major */}
        <div className="flex min-h-0 flex-col gap-2 lg:col-span-5">
          <div className="flex shrink-0 items-center justify-between text-xs text-[#BFB299]">
            <span>
              Các mốc con giai đoạn <strong className="text-[#D8B779]">{currentMajor.label}</strong>
            </span>
            <span>Nhấn để xem chi tiết</span>
          </div>
          <div className="doc-scrollbar flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-1">
            {subEvents.map((ev) => {
              const selected = ev.id === activeEvent.id;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => onSelectEvent(ev.id)}
                  className={`flex items-start gap-3 rounded-lg border p-3 text-left transition ${
                    selected
                      ? 'border-[#D8B779] bg-[#D8B779]/12'
                      : 'border-[#524838] bg-[#171613] hover:border-[#D8B779]/50'
                  }`}
                >
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B779]" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#D8B779]">
                        {ev.dateLabel}
                      </span>
                      <span className="text-[11px] uppercase text-[#BFB299]">
                        {ev.chapterId.toUpperCase()}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-[#F2E4C9]">
                      {ev.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Event Detail + Image */}
        <div className="flex min-h-0 flex-col gap-3 rounded-xl border border-[#524838] bg-[#171613] p-4 lg:col-span-7">
          <div className="shrink-0 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded border border-[#D8B779]/40 bg-[#D8B779]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#D8B779]">
                {activeEvent.dateLabel} · Mốc #{activeEvent.sortOrder}/32
              </span>
              {targetChapter && (
                <button
                  type="button"
                  onClick={() => onOpenChapter(activeEvent.chapterId, activeEvent.id)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#D8B779] bg-[#D8B779]/15 px-3 py-1 text-xs font-semibold text-[#D8B779] transition hover:bg-[#D8B779] hover:text-[#171613]"
                >
                  <span>Mở {targetChapter.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <h3 className="font-serif-heading text-xl font-bold text-[#F2E4C9]">
              {activeEvent.title}
            </h3>

            <ul className="space-y-1 text-sm text-[#F2E4C9]/90">
              {activeEvent.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8B779]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-lg border border-[#D8B779]/35 bg-[#24211C]/90 px-3 py-2 text-xs leading-relaxed text-[#F2E4C9]">
              <strong className="text-[#D8B779]">Ý nghĩa: </strong>
              {activeEvent.significance}
            </div>

            {mode === 'research' && (
              <div className="rounded-lg border border-[#524838] bg-[#24211C] p-2.5 text-xs leading-relaxed text-[#BFB299]">
                <p className="font-semibold text-[#D8B779]">Nghiên cứu mở rộng:</p>
                <p className="mt-1">{activeEvent.research}</p>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#BFB299]">
              <span>Nguồn:</span>
              {activeEvent.sourceIds.map((sid) => {
                const src = SOURCES_MAP[sid];
                return src ? (
                  <a
                    key={sid}
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded border border-[#524838] bg-[#24211C] px-2 py-0.5 text-[#D8B779] hover:border-[#D8B779]"
                  >
                    {sid}
                  </a>
                ) : null;
              })}
            </div>
          </div>

          {activeEvent.imageIds.length > 0 && (
            <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-[#524838]">
              <PhotoViewer imageIds={activeEvent.imageIds} fullBleed />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
