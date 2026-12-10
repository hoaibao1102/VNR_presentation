import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Lightbulb,
  PartyPopper,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { RebusIllustration, type RebusId } from './RebusIllustration';
import type { DurationMode } from '../types/presentation';
import { triggerCelebration } from '../utils/celebrate';

interface HookVoteProps {
  onProceedToTimeline: () => void;
  durationMode?: DurationMode;
}

interface RebusPuzzle {
  id: RebusId;
  number: number;
  answer: string;
  mask: string;
  hint: string;
  note: string;
  isBridge?: boolean;
}

const REBUS_PUZZLES: RebusPuzzle[] = [
  {
    id: 'ao-dai',
    number: 1,
    answer: 'ÁO DÀI',
    mask: '_ _   _ _ _ (5 chữ cái)',
    hint: 'Trang phục truyền thống nổi tiếng của Việt Nam.',
    note: 'Chiếc áo + con đường dài = ÁO DÀI!',
  },
  {
    id: 'bao-thuc',
    number: 2,
    answer: 'BÁO THỨC',
    mask: '_ _ _   _ _ _ _ (7 chữ cái)',
    hint: 'Giúp sinh viên không bị trễ tiết 7 giờ sáng!',
    note: 'Tờ báo + tỉnh thức = BÁO THỨC!',
  },
  {
    id: 'can-bang',
    number: 3,
    answer: 'CÂN BẰNG',
    mask: '_ _ _   _ _ _ _ (7 chữ cái)',
    hint: 'Trạng thái ổn định giữa hai bên.',
    note: 'Cái cân + dấu bằng (=) = CÂN BẰNG!',
  },
  {
    id: 'bong-da',
    number: 4,
    answer: 'BÓNG ĐÁ',
    mask: '_ _ _ _   _ _ (6 chữ cái)',
    hint: 'Môn thể thao vua.',
    note: 'Quả bóng + tảng đá = BÓNG ĐÁ!',
  },
  {
    id: 'mua-da',
    number: 5,
    answer: 'MƯA ĐÁ',
    mask: '_ _ _   _ _ (5 chữ cái)',
    hint: 'Một hiện tượng thời tiết cực đoan.',
    note: 'Cơn mưa + tảng đá = MƯA ĐÁ!',
  },
  {
    id: 'mat-ma',
    number: 6,
    answer: 'MẬT MÃ',
    mask: '_ _ _   _ _ (5 chữ cái)',
    hint: 'Dùng để bảo mật thông tin hoặc giải đố.',
    note: 'Hũ mật + tượng ngựa (mã) = MẬT MÃ!',
  },
  {
    id: 'dong-ho',
    number: 7,
    answer: 'ĐỒNG HỒ',
    mask: '_ _ _ _   _ _ (6 chữ cái)',
    hint: 'Vật dụng dùng để xem giờ.',
    note: 'Đồng tiền + hồ nước = ĐỒNG HỒ!',
  },
  {
    id: 'hanh-ly',
    number: 8,
    answer: 'HÀNH LÝ',
    mask: '_ _ _ _   _ _ (6 chữ cái)',
    hint: 'Thứ bạn mang theo mỗi khi đi du lịch hoặc về quê.',
    note: 'Củ hành + sách Vật Lý = HÀNH LÝ!',
  },
  {
    id: 'hoa-hau',
    number: 9,
    answer: 'HOA HẬU',
    mask: '_ _ _   _ _ _ (6 chữ cái)',
    hint: 'Danh hiệu trong các cuộc thi sắc đẹp.',
    note: 'Bông hoa + quân Hậu cờ vua = HOA HẬU!',
  },
  {
    id: 'lich-su',
    number: 10,
    answer: 'LỊCH SỬ',
    mask: '_ _ _ _   _ _ (6 chữ cái)',
    hint: 'Môn học và câu chuyện của dân tộc giai đoạn 1939–1945 hôm nay!',
    note: 'Tờ lịch + Sư tử = LỊCH SỬ — cùng bước vào hành trình lịch sử 1939–1945 nhé!',
    isBridge: true,
  },
];

const SHORT_PUZZLES = REBUS_PUZZLES.filter(({ number }) => [1, 4, 10].includes(number));
const TIMER_SECONDS = 10;

export function HookVote({ onProceedToTimeline, durationMode = '40m' }: HookVoteProps) {
  const puzzles = durationMode === '25m' ? SHORT_PUZZLES : REBUS_PUZZLES;
  return <HookRound key={durationMode} puzzles={puzzles} onProceedToTimeline={onProceedToTimeline} />;
}

function HookRound({
  puzzles,
  onProceedToTimeline,
}: Pick<HookVoteProps, 'onProceedToTimeline'> & { puzzles: RebusPuzzle[] }) {
  const prefersReducedMotion = useReducedMotion();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [hintMap, setHintMap] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(TIMER_SECONDS);
  const [counting, setCounting] = useState(false);
  const timerRunning = counting && secondsLeft > 0;

  const puzzle = puzzles[currentIdx];
  const isRevealed = Boolean(revealedMap[puzzle.id]);
  const isHintShown = Boolean(hintMap[puzzle.id]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const resetTimer = () => {
    setCounting(false);
    setSecondsLeft(TIMER_SECONDS);
  };

  const toggleTimer = () => {
    if (secondsLeft === 0) setSecondsLeft(TIMER_SECONDS);
    setCounting(!timerRunning);
  };

  const goTo = (idx: number) => {
    resetTimer();
    setCurrentIdx(Math.max(0, Math.min(puzzles.length - 1, idx)));
  };

  return (
    <section className="flex min-h-0 flex-1 flex-col justify-between gap-4 overflow-hidden rounded-2xl border-2 border-[#524838] bg-[#24211C] p-5 lg:p-7">
      {/* Top Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#524838]/70 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded border border-[#D8B779]/50 bg-[#D8B779]/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#D8B779]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Mini-game Khởi động · Câu {currentIdx + 1}/{puzzles.length}
            </span>
            {puzzle.isBridge && (
              <span className="rounded bg-[#A83B32] px-2 py-0.5 text-[11px] font-semibold text-[#F2E4C9]">
                Câu chốt dẫn vào bài
              </span>
            )}
          </div>
          <h2 className="mt-1 font-serif-heading text-xl font-bold text-[#F2E4C9] sm:text-2xl">
            Đuổi hình bắt chữ
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Keep the original question numbers on the tabs across both modes. */}
          <div className="flex flex-wrap gap-1" role="tablist" aria-label="Chọn câu đuổi hình bắt chữ">
            {puzzles.map((item, idx) => {
              const active = idx === currentIdx;
              const done = Boolean(revealedMap[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => goTo(idx)}
                  className={`h-8 w-8 rounded-md border font-mono text-xs font-bold transition ${
                    active
                      ? 'border-[#D8B779] bg-[#D8B779] text-[#171613]'
                      : done
                      ? 'border-[#D8B779]/50 bg-[#D8B779]/15 text-[#D8B779]'
                      : 'border-[#524838] bg-[#171613] text-[#BFB299] hover:border-[#D8B779]'
                  }`}
                >
                  {item.number}
                </button>
              );
            })}
          </div>

          {/* 10s Timer */}
          <div className="flex items-center gap-1.5 rounded-lg border border-[#524838] bg-[#171613] px-2.5 py-1">
            <span
              className={`font-mono text-base font-bold ${
                secondsLeft <= 3 && timerRunning ? 'text-[#A83B32]' : 'text-[#D8B779]'
              }`}
            >
              {String(secondsLeft).padStart(2, '0')}s
            </span>
            <button
              type="button"
              onClick={toggleTimer}
              aria-label={timerRunning ? 'Tạm dừng đếm ngược' : 'Bắt đầu đếm ngược'}
              className="rounded border border-[#524838] p-1 text-[#F2E4C9] hover:border-[#D8B779]"
            >
              {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={resetTimer}
              aria-label="Đặt lại đồng hồ"
              className="rounded border border-[#524838] p-1 text-[#BFB299] hover:border-[#D8B779]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Rebus Stage */}
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={puzzle.id}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.05 : 0.2 }}
            className="flex w-full max-w-6xl flex-col items-center gap-3"
          >
            {/* Visual Canvas */}
            <div className="flex w-full flex-col items-center justify-center rounded-2xl border-2 border-[#524838] bg-[#171613] px-5 py-4 sm:py-5">
              <RebusIllustration id={puzzle.id} />

              <div className="mt-4 font-mono text-base font-semibold tracking-widest text-[#D8B779] sm:text-lg">
                {isRevealed ? (
                  <span className="inline-flex items-center gap-2 rounded-lg bg-[#D8B779] px-5 py-2 text-xl font-extrabold text-[#171613] sm:text-2xl">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    {puzzle.answer}
                  </span>
                ) : (
                  <span className="whitespace-pre-wrap">{puzzle.mask}</span>
                )}
              </div>
            </div>

            {/* Hint or Reveal Explanation */}
            {isHintShown && !isRevealed && (
              <div className="w-full rounded-xl border border-[#D8B779]/40 bg-[#171613] px-4 py-2.5 text-center text-sm text-[#F2E4C9]">
                <span className="font-semibold text-[#D8B779]">Gợi ý: </span>
                {puzzle.hint}
              </div>
            )}

            {isRevealed && (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#D8B779]/50 bg-[#EFE5CF] px-5 py-3 text-center text-sm font-medium text-[#1A1916] sm:text-base"
              >
                <PartyPopper className="h-5 w-5 shrink-0 text-[#A83B32]" aria-hidden="true" />
                <span>
                  <strong className="text-[#A83B32]">Chúc mừng! </strong>
                  {puzzle.note}
                </span>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Controls */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#524838]/70 pt-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setHintMap((prev) => ({ ...prev, [puzzle.id]: true }))}
            disabled={isHintShown || isRevealed}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#524838] bg-[#171613] px-3.5 py-2 text-xs font-medium text-[#D8B779] hover:border-[#D8B779] disabled:opacity-45"
          >
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            <span>Gợi ý</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setCounting(false);
              setRevealedMap((prev) => ({ ...prev, [puzzle.id]: true }));
              triggerCelebration(puzzle.isBridge ? 'grand' : 'normal', Boolean(prefersReducedMotion));
            }}
            disabled={isRevealed}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#D8B779] px-4 py-2 text-sm font-semibold text-[#171613] transition hover:bg-[#E5C992] disabled:opacity-50"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>{isRevealed ? 'Đã mở đáp án' : 'Mở đáp án'}</span>
          </button>

          <button
            type="button"
            onClick={() => triggerCelebration('normal', Boolean(prefersReducedMotion))}
            title="Bắn pháo giấy chúc mừng người trả lời đúng"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#A83B32]/70 bg-[#A83B32]/20 px-3 py-2 text-xs font-semibold text-[#F2E4C9] transition hover:bg-[#A83B32]"
          >
            <PartyPopper className="h-4 w-4 text-[#D8B779]" aria-hidden="true" />
            <span>Chúc mừng!</span>
          </button>

          <button
            type="button"
            onClick={() => goTo(currentIdx - 1)}
            disabled={currentIdx === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-[#524838] bg-[#171613] px-3 py-2 text-xs text-[#F2E4C9] hover:border-[#D8B779] disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Câu trước</span>
          </button>

          {currentIdx < puzzles.length - 1 && (
            <button
              type="button"
              onClick={() => goTo(currentIdx + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#D8B779]/60 bg-[#D8B779]/15 px-3 py-2 text-xs font-semibold text-[#D8B779] hover:bg-[#D8B779] hover:text-[#171613]"
            >
              <span>Câu tiếp</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onProceedToTimeline}
          className="inline-flex items-center gap-2 rounded-lg bg-[#D8B779] px-4 py-2 text-sm font-semibold text-[#171613] transition hover:bg-[#E5C992]"
        >
          <span>Vào bài thuyết trình (Timeline)</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
