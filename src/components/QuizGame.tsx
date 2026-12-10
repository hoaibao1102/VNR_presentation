import { useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CheckCircle2,
  Eye,
  Gift,
  KeyRound,
  Lightbulb,
  PartyPopper,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { CROSSWORD_ROWS, CROSSWORD_VERTICAL } from '../data/quiz';
import { SOURCES_MAP } from '../data/sources';
import { triggerCelebration } from '../utils/celebrate';

interface PersistedCrosswordState {
  version: 3;
  activeRowId: string;
  revealedRowIds: string[];
  revealedHintIds: string[];
  revealedCells: Record<string, number[]>;
  verticalRevealed: boolean;
}

const STORAGE_KEY = 'vnr202_crossword_state_v3';
const MAX_BEFORE = 5;
const TOTAL_COLS = 10;
const TIMER_SECONDS = 15;
const ROW_IDS = CROSSWORD_ROWS.map((row) => row.id);
const KNOWN_ROW_IDS = new Set(ROW_IDS);

function createDefaultState(): PersistedCrosswordState {
  return {
    version: 3,
    activeRowId: CROSSWORD_ROWS[0].id,
    revealedRowIds: [],
    revealedHintIds: [],
    revealedCells: {},
    verticalRevealed: false,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validRowIds(value: unknown): string[] {
  return Array.isArray(value)
    ? [...new Set(value.filter((id): id is string => typeof id === 'string' && KNOWN_ROW_IDS.has(id)))]
    : [];
}

function loadValidState(): PersistedCrosswordState {
  const defaults = createDefaultState();
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as unknown;
    if (!isRecord(parsed) || parsed.version !== 3) return defaults;

    const revealedCells: PersistedCrosswordState['revealedCells'] = {};
    if (isRecord(parsed.revealedCells)) {
      for (const row of CROSSWORD_ROWS) {
        const cells = parsed.revealedCells[row.id];
        if (!Array.isArray(cells)) continue;
        const valid = cells.filter(
          (index): index is number =>
            typeof index === 'number' &&
            Number.isInteger(index) &&
            index >= 0 &&
            index < row.word.length &&
            index !== row.pivotIndex,
        );
        if (valid.length) revealedCells[row.id] = [...new Set(valid)];
      }
    }
    const verticalRevealed = parsed.verticalRevealed === true;
    return {
      version: 3,
      activeRowId:
        typeof parsed.activeRowId === 'string' && KNOWN_ROW_IDS.has(parsed.activeRowId)
          ? parsed.activeRowId
          : defaults.activeRowId,
      revealedRowIds: verticalRevealed ? ROW_IDS : validRowIds(parsed.revealedRowIds),
      revealedHintIds: validRowIds(parsed.revealedHintIds),
      revealedCells,
      verticalRevealed,
    };
  } catch {
    return defaults;
  }
}

export function QuizGame() {
  const prefersReducedMotion = useReducedMotion();
  const [state, setState] = useState<PersistedCrosswordState>(loadValidState);
  const [timerSeconds, setTimerSeconds] = useState(TIMER_SECONDS);
  const [counting, setCounting] = useState(false);
  const timerRunning = counting && timerSeconds > 0;
  const resetTriggerRef = useRef<HTMLButtonElement>(null);
  const resetDialogRef = useRef<HTMLDialogElement>(null);
  const cancelResetRef = useRef<HTMLButtonElement>(null);
  const confirmResetRef = useRef<HTMLButtonElement>(null);
  const resetDescriptionId = useId();

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // The game still works if browser storage is blocked or full.
    }
  }, [state]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const activeRow =
    CROSSWORD_ROWS.find((r) => r.id === state.activeRowId) ?? CROSSWORD_ROWS[0];
  const isRowRevealed = state.revealedRowIds.includes(activeRow.id);
  const isHintShown = state.revealedHintIds.includes(activeRow.id);
  const rowHintCells = state.revealedCells[activeRow.id] ?? [];

  const resetTimer = () => {
    setCounting(false);
    setTimerSeconds(TIMER_SECONDS);
  };

  const toggleTimer = () => {
    if (timerSeconds === 0) setTimerSeconds(TIMER_SECONDS);
    setCounting(!timerRunning);
  };

  const selectRow = (rowId: string) => {
    if (rowId === activeRow.id) return;
    resetTimer();
    setState((prev) => ({ ...prev, activeRowId: rowId }));
  };

  const toggleRowHint = () => {
    setState((prev) => {
      const current = prev.revealedHintIds;
      if (current.includes(activeRow.id)) return prev;
      return { ...prev, revealedHintIds: [...current, activeRow.id] };
    });
  };

  const revealOneHintLetter = () => {
    setState((prev) => {
      const cellsMap = prev.revealedCells;
      const existing = cellsMap[activeRow.id] ?? [];
      const candidates = Array.from({ length: activeRow.word.length }, (_, i) => i).filter(
        (i) => !existing.includes(i) && i !== activeRow.pivotIndex
      );
      if (candidates.length === 0) return prev;
      const nextIdx = candidates[0];
      return {
        ...prev,
        revealedCells: {
          ...cellsMap,
          [activeRow.id]: [...existing, nextIdx],
        },
      };
    });
  };

  const revealActiveRow = () => {
    setCounting(false);
    setState((prev) => ({
      ...prev,
      revealedRowIds: prev.revealedRowIds.includes(activeRow.id)
        ? prev.revealedRowIds
        : [...prev.revealedRowIds, activeRow.id],
    }));
    triggerCelebration('normal', Boolean(prefersReducedMotion));
  };

  const revealVerticalKeyword = () => {
    setCounting(false);
    setState((prev) => ({
      ...prev,
      verticalRevealed: true,
      revealedRowIds: ROW_IDS,
    }));
    triggerCelebration('grand', Boolean(prefersReducedMotion));
  };

  const openResetDialog = () => {
    const dialog = resetDialogRef.current;
    if (!dialog || dialog.open) return;
    setCounting(false);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.open = true;
    cancelResetRef.current?.focus();
  };

  const closeResetDialog = () => {
    const dialog = resetDialogRef.current;
    if (!dialog?.open) return;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.open = false;
    resetTriggerRef.current?.focus();
  };

  const handleReset = () => {
    resetTimer();
    setState(createDefaultState());
    closeResetDialog();
  };

  return (
    <section className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden rounded-2xl border-2 border-[#524838] bg-[#24211C] p-4 lg:p-5">
      {/* Header & Controls */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#524838]/70 pb-2.5">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#D8B779]">
            <Gift className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Trò chơi cá nhân · Giơ tay trả lời đúng nhận quà</span>
          </p>
          <h2 className="mt-0.5 font-serif-heading text-xl font-bold text-[#F2E4C9] sm:text-2xl">
            Giải Ô Chữ Lịch Sử (1939–1945)
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => triggerCelebration('normal', Boolean(prefersReducedMotion))}
            title="Bắn pháo giấy chúc mừng người trả lời đúng"
            className="inline-flex items-center gap-1 rounded-md border border-[#A83B32]/70 bg-[#A83B32]/20 px-3 py-1.5 text-xs font-semibold text-[#F2E4C9] transition hover:bg-[#A83B32]"
          >
            <PartyPopper className="h-3.5 w-3.5 text-[#D8B779]" aria-hidden="true" />
            <span>Chúc mừng!</span>
          </button>

          <button
            type="button"
            onClick={revealVerticalKeyword}
            disabled={state.verticalRevealed}
            className="inline-flex items-center gap-1 rounded-md border border-[#D8B779]/60 bg-[#D8B779]/15 px-3 py-1.5 text-xs font-semibold text-[#D8B779] hover:bg-[#D8B779] hover:text-[#171613] disabled:opacity-40"
          >
            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Mở từ khóa dọc</span>
          </button>

          <button
            ref={resetTriggerRef}
            type="button"
            onClick={openResetDialog}
            className="inline-flex items-center gap-1 rounded-md border border-[#A83B32]/60 bg-[#A83B32]/15 px-3 py-1.5 text-xs text-[#F2E4C9] hover:bg-[#A83B32]/30"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Split: Crossword Board (Left 7 cols) + Clue & Vertical Keyword Panel (Right 5 cols) */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-12">
        {/* LEFT: Crossword Grid Board */}
        <div className="flex min-h-0 flex-col justify-center rounded-xl border border-[#524838] bg-[#EFE5CF] p-5 text-[#1A1916] lg:col-span-7">
          <div className="mb-3 flex items-center justify-between text-xs font-semibold text-[#524838]">
            <span>Chọn số hàng (1–6) để xem câu hỏi gợi ý</span>
            <span className="font-mono text-[#A83B32]">
              Đã mở: {state.revealedRowIds.length}/6 hàng
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {CROSSWORD_ROWS.map((row) => {
              const revealed = state.revealedRowIds.includes(row.id);
              const isSelected = row.id === activeRow.id;
              const offset = MAX_BEFORE - row.pivotIndex;

              return (
                <div
                  key={row.id}
                  className={`flex items-center gap-2.5 rounded-lg p-1.5 transition ${
                    isSelected ? 'bg-[#1A1916]/10 ring-1 ring-[#1A1916]/40' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => selectRow(row.id)}
                    aria-label={`Chọn hàng ngang số ${row.number}`}
                    aria-pressed={isSelected}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 font-mono text-sm font-bold transition sm:h-11 sm:w-11 sm:text-base ${
                      isSelected
                        ? 'border-[#A83B32] bg-[#A83B32] text-[#EFE5CF]'
                        : revealed
                        ? 'border-[#1A1916] bg-[#1A1916] text-[#D8B779]'
                        : 'border-[#1A1916] bg-[#F7F0DF] text-[#1A1916] hover:bg-[#D8B779]/40'
                    }`}
                  >
                    {row.number}
                  </button>

                  <div className="grid flex-1 grid-cols-10 gap-1.5">
                    {Array.from({ length: TOTAL_COLS }).map((_, colIdx) => {
                      const charIdx = colIdx - offset;
                      const hasLetter = charIdx >= 0 && charIdx < row.word.length;
                      if (!hasLetter) {
                        return <div key={colIdx} className="aspect-square" aria-hidden="true" />;
                      }

                      const isPivot = colIdx === MAX_BEFORE;
                      const letter = row.word[charIdx];
                      const isHintCell = (state.revealedCells[row.id] ?? []).includes(charIdx);
                      const showChar =
                        revealed || isHintCell || (isPivot && state.verticalRevealed);

                      return (
                        <motion.button
                          key={colIdx}
                          type="button"
                          onClick={() => selectRow(row.id)}
                          aria-label={`Hàng ${row.number}, ô ${charIdx + 1}${showChar ? `: ${letter}` : ''}`}
                          initial={false}
                          animate={
                            showChar && !prefersReducedMotion
                              ? { rotateX: [90, 0] }
                              : { rotateX: 0 }
                          }
                          transition={{ duration: 0.25 }}
                          className={`flex aspect-square items-center justify-center rounded-md border-2 font-mono text-base font-extrabold uppercase shadow-sm sm:text-xl ${
                            isPivot
                              ? showChar
                                ? 'border-[#A83B32] bg-[#D8B779] text-[#1A1916]'
                                : 'border-[#A83B32] bg-[#D8B779]/45 text-transparent'
                              : showChar
                              ? 'border-[#1A1916] bg-[#FFFFFF] text-[#1A1916]'
                              : 'border-[#1A1916]/70 bg-[#F7F0DF] text-transparent hover:border-[#1A1916]'
                          }`}
                        >
                          {showChar ? letter : ''}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Active Clue + Hint + Reveal + Vertical Keyword */}
        <div className="flex min-h-0 flex-col justify-between gap-3 rounded-xl border border-[#524838] bg-[#171613] p-5 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded border border-[#D8B779]/40 bg-[#D8B779]/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#D8B779]">
                Hàng ngang số {activeRow.number} · {activeRow.word.length} chữ cái
              </span>

              <div className="flex items-center gap-1.5 rounded-lg border border-[#524838] bg-[#24211C] px-2.5 py-1">
                <span
                  className={`font-mono text-sm font-bold ${
                    timerSeconds <= 4 && timerRunning ? 'text-[#A83B32]' : 'text-[#D8B779]'
                  }`}
                >
                  {String(timerSeconds).padStart(2, '0')}s
                </span>
                <button
                  type="button"
                  onClick={toggleTimer}
                  aria-label={timerRunning ? 'Tạm dừng đồng hồ' : 'Chạy đồng hồ'}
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

            <h3 className="font-serif-heading text-xl font-bold leading-snug text-[#F2E4C9] sm:text-2xl">
              {activeRow.clue}
            </h3>

            {!isRowRevealed ? (
              <div className="space-y-3">
                {isHintShown && (
                  <div className="rounded-lg border border-[#D8B779]/40 bg-[#24211C] px-3.5 py-2.5 text-sm leading-relaxed text-[#F2E4C9]">
                    <span className="font-semibold text-[#D8B779]">Gợi ý: </span>
                    {activeRow.hint}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={toggleRowHint}
                    disabled={isHintShown}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#524838] bg-[#24211C] px-3 py-2.5 text-xs font-medium text-[#D8B779] transition hover:border-[#D8B779] disabled:opacity-45"
                  >
                    <Lightbulb className="h-4 w-4" aria-hidden="true" />
                    <span>{isHintShown ? 'Đã hiện gợi ý' : 'Gợi ý bối cảnh'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={revealOneHintLetter}
                    disabled={rowHintCells.length >= activeRow.word.length - 1}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#524838] bg-[#24211C] px-3 py-2.5 text-xs font-medium text-[#F2E4C9] transition hover:border-[#D8B779] disabled:opacity-45"
                  >
                    <Sparkles className="h-4 w-4 text-[#D8B779]" aria-hidden="true" />
                    <span>Mở 1 chữ cái</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={revealActiveRow}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#D8B779] px-4 py-3 text-sm font-semibold text-[#171613] transition hover:bg-[#E5C992]"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>Mở ô chữ hàng {activeRow.number}</span>
                </button>
              </div>
            ) : (
              <div className="rounded-xl border border-[#D8B779]/50 bg-[#24211C] p-4 text-sm">
                <div className="flex items-center gap-2 text-base font-semibold text-[#D8B779]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <span>Đáp án: {activeRow.displayAnswer}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#F2E4C9]/90 sm:text-sm">
                  {activeRow.explanation}
                </p>
                <div className="mt-2 flex gap-2 text-xs text-[#BFB299]">
                  <span>Nguồn:</span>
                  {activeRow.sourceIds.map((sid) => {
                    const src = SOURCES_MAP[sid];
                    return src ? (
                      <a
                        key={sid}
                        href={src.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#D8B779] underline-offset-2 hover:underline"
                      >
                        {sid}
                      </a>
                    ) : null;
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Vertical Keyword Box */}
          <div className="rounded-xl border border-[#D8B779]/40 bg-[#24211C] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[#D8B779]">
                Từ khóa dọc bí ẩn (6 chữ cái)
              </span>
              {state.verticalRevealed && (
                <span className="rounded bg-[#D8B779] px-2.5 py-0.5 font-mono text-sm font-bold text-[#171613]">
                  {CROSSWORD_VERTICAL.keyword}
                </span>
              )}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#BFB299] sm:text-sm">
              {state.verticalRevealed
                ? CROSSWORD_VERTICAL.meaning
                : 'Các chữ cái ở cột vàng sẽ ghép thành từ khóa trung tâm — ai đoán trúng từ khóa dọc nhận quà đặc biệt!'}
            </p>
          </div>
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      <dialog
        ref={resetDialogRef}
        aria-modal="true"
        aria-label="Xác nhận đặt lại trò chơi"
        aria-describedby={resetDescriptionId}
        onCancel={(event) => {
          event.preventDefault();
          closeResetDialog();
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            closeResetDialog();
          } else if (event.key === 'Tab') {
            const from = event.shiftKey ? cancelResetRef.current : confirmResetRef.current;
            const to = event.shiftKey ? confirmResetRef.current : cancelResetRef.current;
            if (document.activeElement === from) {
              event.preventDefault();
              to?.focus();
            }
          }
        }}
        className="fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-w-sm rounded-xl border border-[#524838] bg-[#24211C] p-5 shadow-xl backdrop:bg-[#171613]/85"
      >
        <h3 className="font-serif-heading text-lg font-bold text-[#F2E4C9]">
          Đặt lại bảng ô chữ?
        </h3>
        <p id={resetDescriptionId} className="mt-2 text-sm text-[#BFB299]">
          Thao tác này sẽ đóng toàn bộ ô chữ để chơi lại từ đầu.
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <button
            ref={cancelResetRef}
            type="button"
            onClick={closeResetDialog}
            className="rounded-lg border border-[#524838] px-3 py-1.5 text-xs text-[#F2E4C9]"
          >
            Hủy
          </button>
          <button
            ref={confirmResetRef}
            type="button"
            onClick={handleReset}
            className="rounded-lg bg-[#A83B32] px-3 py-1.5 text-xs font-semibold text-[#F2E4C9]"
          >
            Xác nhận Reset
          </button>
        </div>
      </dialog>
    </section>
  );
}
