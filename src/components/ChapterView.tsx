import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BookOpen, ExternalLink, Sparkles } from 'lucide-react';
import { CHAPTER_2_TOPIC_ORDER, CHAPTER_2_TOPICS, type Chapter2Topic } from '../data/chapter2';
import { C5_OVERVIEW_IMAGES, CHAPTERS_MAP } from '../data/chapters';
import { EVENTS_MAP, HISTORICAL_EVENTS } from '../data/events';
import { SOURCES_MAP } from '../data/sources';
import type { PresentationMode } from '../types/presentation';
import { StrategicShiftDiagram, ThreePillarsDiagram } from './HistoricalDiagrams';
import { PhotoViewer } from './PhotoViewer';

interface ChapterViewProps {
  chapterId: 'c1' | 'c2' | 'c3' | 'c4' | 'c5' | 'c6';
  mode: PresentationMode;
  c2Topic: Chapter2Topic;
  onSelectC2Topic: (topic: Chapter2Topic) => void;
  selectedEventId: string;
  onSelectEvent: (eventId: string) => void;
}

function Chapter2SpeakerCues({ topicKey }: { topicKey: Chapter2Topic }) {
  const topic = CHAPTER_2_TOPICS[topicKey];
  return (
    <section
      aria-labelledby="chapter-2-cue-heading"
      tabIndex={0}
      className="doc-scrollbar min-h-0 space-y-2 lg:overflow-y-auto"
    >
      <h3 id="chapter-2-cue-heading" className="font-serif-heading text-xl font-bold text-[#A83B32]">
        {topic.title}
      </h3>
      <ol className={topicKey === 'decisions' ? 'space-y-1' : 'space-y-1.5'} aria-label={topic.title}>
        {topic.cues.map(([title, detail], index) => (
          <li key={title} className={`rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] px-3 text-sm leading-snug sm:text-base ${
            topicKey === 'decisions' ? 'py-1' : 'py-1.5'
          }`}>
            <strong>
              {topicKey === 'decisions' && <span className="mr-2 text-[#A83B32]" aria-hidden="true">{index + 1}.</span>}
              {title}
            </strong>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
      <p className="rounded-lg border-l-4 border-[#A83B32] bg-[#E4D6B8]/80 px-3 py-1.5 text-sm font-semibold leading-snug sm:text-base">
        {topic.takeaway}
      </p>
    </section>
  );
}

export function ChapterView({
  chapterId,
  mode,
  c2Topic: topicKey,
  onSelectC2Topic,
  selectedEventId,
  onSelectEvent,
}: ChapterViewProps) {
  const chapter = CHAPTERS_MAP[chapterId];
  const prefersReducedMotion = useReducedMotion();

  if (!chapter) return null;

  const chapterEvents = HISTORICAL_EVENTS.filter((e) => e.chapterId === chapterId);
  const activeEvent =
    chapterEvents.find((e) => e.id === selectedEventId) ?? chapterEvents[0];
  const isChapter2 = chapterId === 'c2';
  const showSpeakerCues = isChapter2 && mode === 'presentation';
  const isChapter5Overview = chapterId === 'c5' && mode === 'presentation';
  const chapterImages = chapterId === 'c5'
    ? isChapter5Overview && activeEvent?.id === 'order' ? C5_OVERVIEW_IMAGES : []
    : chapter.imageIds;
  const activeImageIds = showSpeakerCues
    ? CHAPTER_2_TOPICS[topicKey].imageIds
    : [...new Set([...(activeEvent?.imageIds ?? []), ...chapterImages])];
  const sources = (
    <div className="flex flex-wrap gap-1">
      {chapter.sourceIds.map((id) => {
        const source = SOURCES_MAP[id];
        return source ? (
          <a
            key={id}
            href={source.url}
            target="_blank"
            rel="noreferrer"
            title={source.label}
            className={`inline-flex items-center gap-0.5 rounded border px-1.5 py-0.5 font-mono text-[11px] font-semibold ${
              showSpeakerCues
                ? 'border-[#524838] bg-[#171613] text-[#BFB299] hover:border-[#D8B779] hover:text-[#D8B779]'
                : 'border-[#1A1916]/40 bg-[#1A1916]/5 text-[#1A1916] hover:bg-[#1A1916] hover:text-[#EFE5CF]'
            }`}
          >
            {id} <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
          </a>
        ) : null;
      })}
    </div>
  );

  return (
    <section className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border-2 border-[#524838] bg-[#24211C] shadow-2xl">
      {showSpeakerCues && (
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#524838] bg-[#1C1A16] px-4 py-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B779]/40 bg-[#D8B779]/10 px-3 py-0.5 text-xs font-semibold text-[#D8B779]">
            <Sparkles className="h-3 w-3 text-[#A83B32]" aria-hidden="true" />
            Phần 02 · {chapter.presenter} ({chapter.studentId})
          </span>
          <div
            role="group"
            aria-label="Mạch trình bày phần 02"
            className="order-last flex w-full flex-wrap gap-1 rounded-lg border border-[#524838] bg-[#24211C] p-1 sm:order-none sm:w-auto"
          >
            {CHAPTER_2_TOPIC_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === topicKey}
                onClick={() => onSelectC2Topic(id)}
                className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold whitespace-nowrap transition sm:flex-none sm:px-3 ${
                  id === topicKey ? 'bg-[#D8B779] text-[#171613]' : 'text-[#BFB299] hover:bg-[#171613] hover:text-[#F2E4C9]'
                }`}
              >
                {CHAPTER_2_TOPICS[id].label}
              </button>
            ))}
          </div>
          {sources}
        </header>
      )}
      {/* 50/50 Editorial Split Slide: Nội dung 1 bên — Ảnh / Tư liệu 1 bên */}
      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-12">
        {/* LEFT PANE: Slide Content (6 cols ~ 50%, warm archival paper aesthetic) */}
        <div
          className={`flex min-h-0 flex-col justify-between gap-3 border-b border-[#524838] bg-[#EFE5CF] p-4 text-[#1A1916] sm:p-5 lg:col-span-6 lg:border-b-0 lg:border-r lg:p-6 ${
            mode === 'research' ? 'doc-scrollbar overflow-y-auto' : 'overflow-hidden'
          }`}
        >
          <div className="flex min-h-0 flex-1 flex-col gap-3">
            {/* Editorial Pill Header */}
            {!showSpeakerCues && <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1A1916] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#1A1916]">
                <Sparkles className="h-3.5 w-3.5 text-[#A83B32]" aria-hidden="true" />
                <span>
                  Chapter {chapter.number}/6 · {chapter.presenter} ({chapter.studentId})
                </span>
              </div>
              {sources}
            </div>}

            {/* Bold Editorial Title + Underline */}
            <div className={showSpeakerCues ? 'shrink-0' : undefined}>
              <h2 className="font-serif-heading text-2xl font-extrabold uppercase leading-tight text-[#1A1916] sm:text-3xl lg:text-[34px]">
                {chapter.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#524838]">
                {chapter.subtitle}
              </p>
              <div className="mt-3 h-[2px] w-full bg-[#1A1916]" />
            </div>

            {/* Concise Slide Bullets */}
            {showSpeakerCues ? (
              <Chapter2SpeakerCues key={topicKey} topicKey={topicKey} />
            ) : (
              <ul className="space-y-2">
                {chapter.slideBullets.map((bullet, idx) => (
                  <motion.li
                    key={bullet}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0.05 : 0.25,
                      delay: prefersReducedMotion ? 0 : idx * 0.06,
                    }}
                    className="flex items-start gap-2.5 rounded-lg border border-[#1A1916]/20 bg-[#F7F0DF] px-3.5 py-2.5 text-sm font-medium leading-relaxed text-[#1A1916] sm:text-base"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#A83B32]" />
                    <span>{bullet}</span>
                  </motion.li>
                ))}
              </ul>
            )}

            {/* Chapter 1-5 Key Significance Callout */}
            {!showSpeakerCues && chapter.significanceSummary && (
              <div className="rounded-lg border-l-4 border-[#A83B32] bg-[#E4D6B8]/80 px-3.5 py-2 text-xs leading-relaxed text-[#1A1916] sm:text-sm">
                <strong className="font-bold text-[#A83B32]">Ý nghĩa trọng tâm: </strong>
                {chapter.significanceSummary}
              </div>
            )}

            {/* Chapter 6 Real-World Connection Illustration */}
            {chapterId === 'c6' && (
              <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-[#1A1916]/25 bg-[#171613]">
                <div className="relative min-h-0 flex-1 overflow-hidden">
                  <img
                    src="/assets/history/vn-students.jpg"
                    alt="Sinh viên Việt Nam trong ngày tốt nghiệp đại học"
                    className="absolute inset-0 h-full w-full object-cover object-[50%_62%]"
                  />
                </div>
                <div className="shrink-0 border-t border-[#524838]/60 bg-[#24211C] px-3 py-1.5 text-[11px] text-[#BFB299]">
                  <span className="font-semibold text-[#D8B779]">Minh họa liên hệ hiện nay: </span>
                  Thế hệ sinh viên Việt Nam chủ động rèn năng lực nội sinh trước thời cơ mới (ảnh Wikimedia Commons).
                </div>
              </div>
            )}

            {/* Comparison Table (c1, c4) or Diagrams (c2, c3) in Research Mode */}
            {mode === 'research' && chapterId === 'c2' && <StrategicShiftDiagram />}
            {mode === 'research' && chapterId === 'c3' && <ThreePillarsDiagram />}
            {chapter.comparison && (
              <div className="overflow-hidden rounded-xl border border-[#1A1916]/30 bg-[#F7F0DF]">
                <div className="border-b border-[#1A1916]/20 bg-[#E4D6B8] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1A1916]">
                  {chapter.comparison.title}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="border-b border-[#1A1916]/20 text-[#524838]">
                      <tr>
                        {chapter.comparison.hasCriteria && (
                          <th className="px-3 py-1.5 font-semibold">Tiêu chí</th>
                        )}
                        <th className="px-3 py-1.5 font-semibold text-[#1A1916]">
                          {chapter.comparison.leftHeader}
                        </th>
                        <th className="px-3 py-1.5 font-semibold text-[#A83B32]">
                          {chapter.comparison.rightHeader}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1A1916]/15">
                      {chapter.comparison.rows.map((row, idx) => (
                        <tr key={idx}>
                          {chapter.comparison?.hasCriteria && (
                            <td className="px-3 py-2 font-medium text-[#524838]">
                              {row.criteria}
                            </td>
                          )}
                          <td className="px-3 py-2 text-[#3A352D]">{row.left}</td>
                          <td className="px-3 py-2 font-semibold text-[#1A1916]">
                            {row.right}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Research Mode Expanded Content */}
            <AnimatePresence>
              {mode === 'research' && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0.05 : 0.2 }}
                  className="space-y-2.5 rounded-xl border border-[#1A1916]/30 bg-[#F7F0DF] p-3.5"
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A83B32]">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>Chế độ nghiên cứu mở rộng</span>
                  </div>
                  {chapter.researchSections.map((sec) => (
                    <div key={sec.heading} className="space-y-0.5">
                      <h3 className="font-serif-heading text-sm font-bold text-[#1A1916]">
                        {sec.heading}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#3A352D]">
                        {sec.body}
                      </p>
                    </div>
                  ))}
                  {activeEvent && EVENTS_MAP[activeEvent.id] && (
                    <div className="border-t border-[#1A1916]/20 pt-2 text-xs text-[#3A352D]">
                      <span className="font-bold text-[#A83B32]">
                        Chi tiết mốc {activeEvent.dateLabel}:
                      </span>{' '}
                      {activeEvent.research}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sub-event selector pills at bottom of left pane */}
          {!showSpeakerCues && chapterEvents.length > 0 && (
            <div className={`rounded-xl border border-[#1A1916]/25 bg-[#E4D6B8]/70 p-3 ${isChapter2 ? 'shrink-0' : ''}`}>
              <div className="mb-1.5 flex items-center justify-between text-xs text-[#524838]">
                <span className="font-semibold">
                  Mốc sự kiện thuộc Chapter {chapter.number}
                </span>
                {activeEvent && (
                  <span className="font-mono font-semibold text-[#A83B32]">
                    {activeEvent.dateLabel}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {chapterEvents.map((event) => (
                  <button
                    key={event.id}
                    type="button"
                    onClick={() => onSelectEvent(event.id)}
                    aria-pressed={event.id === activeEvent?.id}
                    className={`rounded-md border px-2 py-1 text-xs transition ${
                      event.id === activeEvent?.id
                        ? 'border-[#1A1916] bg-[#1A1916] font-semibold text-[#EFE5CF]'
                        : 'border-[#1A1916]/30 bg-[#F7F0DF] text-[#1A1916] hover:border-[#1A1916]'
                    }`}
                  >
                    <span className="font-mono">{event.dateLabel}</span> · {event.title}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT PANE: Full-Bleed Archival Image / Chapter 6 Matrix (6 cols ~ 50%) */}
        <div className={`flex min-h-0 flex-col bg-[#171613] lg:col-span-6 ${isChapter2 ? 'h-[26rem] lg:h-auto' : ''} ${chapterId === 'c5' ? 'min-h-72 lg:min-h-0' : ''}`}>
          {activeImageIds.length > 0 ? (
            <PhotoViewer
              key={showSpeakerCues ? topicKey : chapterId === 'c5' ? activeEvent?.id : 'events'}
              imageIds={activeImageIds}
              fullBleed
            />
          ) : chapterId === 'c5' && activeEvent ? (
            <article className="flex flex-1 flex-col justify-center gap-4 p-6 sm:p-9">
              <p className="font-mono text-sm font-bold text-[#D8B779]">{activeEvent.dateLabel}</p>
              <h3 className="text-2xl font-bold text-[#F2E4C9]">{activeEvent.title}</h3>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#F2E4C9] marker:text-[#D8B779]">
                {activeEvent.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </article>
          ) : (
            /* Chapter 6 Right Pane: Lessons Matrix & Student AI Scenario */
            chapter.lessons && (
              <div className="flex flex-1 flex-col justify-between gap-4 bg-[#24211C] p-5 sm:p-6">
                <div className="overflow-hidden rounded-xl border border-[#524838] bg-[#171613]">
                  <div className="border-b border-[#524838] bg-[#2D2923] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#D8B779]">
                    Từ bài học lịch sử đến hành động của sinh viên
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="border-b border-[#524838]/70 text-[#BFB299]">
                        <tr>
                          <th className="px-3.5 py-2">Bài học</th>
                          <th className="px-3.5 py-2">Liên hệ hiện nay</th>
                          <th className="px-3.5 py-2 text-[#D8B779]">Hành động SV</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#524838]/50">
                        {chapter.lessons.map((row) => (
                          <tr key={row.lesson}>
                            <td className="px-3.5 py-2.5 font-semibold text-[#F2E4C9]">
                              {row.lesson}
                            </td>
                            <td className="px-3.5 py-2.5 text-[#BFB299]">
                              {row.modernContext}
                            </td>
                            <td className="px-3.5 py-2.5 text-[#F2E4C9]">
                              {row.studentAction}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="rounded-xl border border-[#D8B779]/50 bg-[#171613] p-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#D8B779]">
                    Tình huống liên hệ · Sinh viên &amp; AI
                  </span>
                  <h3 className="mt-1.5 font-serif-heading text-lg font-bold text-[#F2E4C9]">
                    Công cụ AI không tự tạo ra năng lực
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#BFB299] sm:text-sm">
                    Một nhóm sinh viên muốn tận dụng AI để làm sản phẩm. Nếu thiếu kỹ năng lập trình, kiểm chứng, dữ liệu và phối hợp, cơ hội khó biến thành sản phẩm tốt.
                  </p>
                  <div className="mt-3 rounded-lg border border-[#524838] bg-[#24211C] p-3">
                    <p className="text-xs font-semibold text-[#D8B779]">
                      Câu hỏi tương tác lớp:
                    </p>
                    <p className="mt-1 text-sm italic text-[#F2E4C9]">
                      “Trong sáu tháng tới, một kỹ năng nào bạn sẽ chủ động chuẩn bị?”
                    </p>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
