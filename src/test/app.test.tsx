import { describe, expect, it, beforeEach } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { HISTORICAL_EVENTS, MAJOR_MILESTONES } from '../data/events';
import { CHAPTERS } from '../data/chapters';
import { CROSSWORD_ROWS, CROSSWORD_VERTICAL, QUIZ_QUESTIONS } from '../data/quiz';
import { SOURCES_MAP } from '../data/sources';
import { IMAGES_MAP } from '../data/images';
import { HookVote } from '../components/HookVote';
import { QuizGame } from '../components/QuizGame';
import { App } from '../app/App';

describe('VNR202 Data Integrity', () => {
  it('contains all 32 historical events with valid references', () => {
    expect(HISTORICAL_EVENTS).toHaveLength(32);
    expect(MAJOR_MILESTONES).toHaveLength(7);

    const majorIds = new Set(MAJOR_MILESTONES.map((m) => m.id));
    HISTORICAL_EVENTS.forEach((ev, idx) => {
      expect(ev.sortOrder).toBe(idx + 1);
      expect(majorIds.has(ev.majorId)).toBe(true);
      expect(ev.sourceIds.length).toBeGreaterThan(0);
      ev.sourceIds.forEach((sid) => expect(SOURCES_MAP[sid]).toBeDefined());
      ev.imageIds.forEach((iid) => expect(IMAGES_MAP[iid]).toBeDefined());
    });
    const cuuQuoc = HISTORICAL_EVENTS.find((ev) => ev.id === 'cuuquoc');
    expect(cuuQuoc?.dateLabel).toBe('25/01/1942');
    expect(cuuQuoc?.sourceIds).toContain('S20');
    expect(IMAGES_MAP.cuuquoc.caption).toContain(cuuQuoc?.dateLabel);
  });

  it('contains 6 chapters with scripts, research, and 25m/40m durations', () => {
    expect(CHAPTERS).toHaveLength(6);
    CHAPTERS.forEach((ch, idx) => {
      expect(ch.number).toBe(idx + 1);
      expect(ch.notes.length).toBeGreaterThan(20);
      expect(ch.researchSections.length).toBeGreaterThan(0);
      expect(ch.durationSeconds).toBe(200);
      expect(ch.extendedDurationSeconds).toBe(300);
    });
  });

  it('contains 10 quiz questions with 5 in the short set', () => {
    expect(QUIZ_QUESTIONS).toHaveLength(10);
    expect(QUIZ_QUESTIONS.filter((q) => q.inShortSet)).toHaveLength(5);
    QUIZ_QUESTIONS.forEach((q) => {
      expect(q.options).toHaveLength(4);
      expect(q.answerIndex).toBeGreaterThanOrEqual(0);
      expect(q.answerIndex).toBeLessThan(4);
    });
  });

  it('aligns crossword rows cleanly on the vertical keyword DOCLAP', () => {
    expect(CROSSWORD_ROWS).toHaveLength(6);
    CROSSWORD_ROWS.forEach((row, idx) => {
      expect(row.word[row.pivotIndex]).toBe(CROSSWORD_VERTICAL.letters[idx]);
    });
  });
});

describe('Interactive HookVote (Đuổi hình bắt chữ)', () => {
  it('renders 10 rebus puzzles, supports hint and reveal, and bridges at question 10', async () => {
    render(<HookVote onProceedToTimeline={() => {}} />);

    expect(screen.getByText(/Đuổi hình bắt chữ/i)).toBeInTheDocument();
    expect(screen.queryByText('ÁO DÀI')).not.toBeInTheDocument();

    // Show hint then reveal puzzle 1
    fireEvent.click(screen.getByRole('button', { name: /Gợi ý/i }));
    expect(screen.getByText(/Trang phục truyền thống/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Mở đáp án/i }));
    expect(screen.getByText('ÁO DÀI')).toBeInTheDocument();

    // Jump to question 10 (LỊCH SỬ bridge)
    fireEvent.click(screen.getByRole('tab', { name: '10' }));
    expect(await screen.findByText(/Câu chốt dẫn vào bài/i)).toBeInTheDocument();
  });
});

describe('Interactive Crossword QuizGame', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('does not show answer before reveal, supports hints, vertical keyword, and reset', () => {
    render(<QuizGame />);

    // Answer hidden before reveal
    expect(screen.queryByText(/Đáp án: BA ĐÌNH/i)).not.toBeInTheDocument();

    // Show context hint
    fireEvent.click(screen.getByRole('button', { name: /Gợi ý bối cảnh/i }));
    expect(screen.getByText(/quảng trường lịch sử/i)).toBeInTheDocument();

    // Reveal row 1
    fireEvent.click(screen.getByRole('button', { name: /Mở ô chữ hàng 1/i }));
    expect(screen.getByText(/Đáp án: BA ĐÌNH/i)).toBeInTheDocument();

    // Reveal vertical keyword
    fireEvent.click(screen.getByRole('button', { name: /Mở từ khóa dọc/i }));
    expect(screen.getByText('ĐỘC LẬP')).toBeInTheDocument();

    // Reset with confirmation
    fireEvent.click(screen.getByRole('button', { name: /^Reset$/i }));
    fireEvent.click(screen.getByRole('button', { name: /Xác nhận Reset/i }));
    expect(screen.queryByText(/Đáp án: BA ĐÌNH/i)).not.toBeInTheDocument();
  });
});

describe('App Navigation, Timeline Visibility & Shortcuts', () => {
  beforeEach(() => {
    window.location.hash = '';
  });

  it('renders cover, hides timeline on timeline overview/game, and shows top timeline on chapters', async () => {
    render(<App />);
    expect(screen.getByText(/Phong trào giải phóng dân tộc/i)).toBeInTheDocument();

    // T opens timeline overview -> redundant bottom TimelineBar is hidden
    fireEvent.keyDown(window, { key: 't' });
    expect(await screen.findByText(/Trục thời gian tổng thể/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/Trục thời gian 7 mốc lớn/i)).not.toBeInTheDocument();

    // Enter Chapter 1 -> Top TimelineBar is shown
    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu Chapter 1/i }));
    const timelineNav = await screen.findByLabelText(/Trục thời gian 7 mốc lớn/i);
    expect(timelineNav).toBeInTheDocument();

    // Chapter 5 keeps August active until the 2 September conclusion.
    fireEvent.click(within(timelineNav).getByRole('button', { name: /08\/1945/i }));
    expect(within(timelineNav).getByRole('button', { name: /08\/1945/i })).toHaveAttribute('aria-current', 'step');
    expect(await screen.findByRole('heading', { name: /Thời cơ ngàn năm có một/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(within(timelineNav).getByRole('button', { name: /08\/1945/i })).toHaveAttribute('aria-current', 'step');
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    const step0209 = within(timelineNav).getByRole('button', { name: /02\/09/i });
    expect(step0209).toHaveAttribute('aria-current', 'step');

    // Click Game in topbar -> TimelineBar is hidden
    fireEvent.click(screen.getByRole('button', { name: /^Game$/i }));
    expect(await screen.findByText(/Giải Ô Chữ Lịch Sử/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/Trục thời gian 7 mốc lớn/i)).not.toBeInTheDocument();

    // Home returns to cover
    fireEvent.keyDown(window, { key: 'Home' });
    expect(await screen.findByText(/Bắt đầu thuyết trình/i)).toBeInTheDocument();
  });
});
