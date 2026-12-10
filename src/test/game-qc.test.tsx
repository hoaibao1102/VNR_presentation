import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HookVote } from '../components/HookVote';
import { QuizGame } from '../components/QuizGame';
import { RebusIllustration } from '../components/RebusIllustration';

const STORAGE_KEY = 'vnr202_crossword_state_v3';

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('Rebus presentation modes', () => {
  it('runs 1, 4, 10 in 25m and restores all ten in 40m or without a mode prop', () => {
    const proceed = vi.fn();
    const { rerender } = render(<HookVote durationMode="25m" onProceedToTimeline={proceed} />);
    expect(screen.getAllByRole('tab').map((tab) => tab.textContent)).toEqual(['1', '4', '10']);
    fireEvent.click(screen.getByRole('button', { name: 'Câu tiếp' }));
    expect(screen.getByRole('tab', { name: '4' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/Câu 2\/3/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Câu tiếp' }));
    expect(screen.getByRole('tab', { name: '10' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/Câu chốt dẫn vào bài/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Câu tiếp' })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Vào bài thuyết trình/ }));
    expect(proceed).toHaveBeenCalledOnce();

    rerender(<HookVote durationMode="40m" onProceedToTimeline={proceed} />);
    expect(screen.getAllByRole('tab').map((tab) => tab.textContent)).toEqual(
      Array.from({ length: 10 }, (_, index) => String(index + 1)),
    );
    rerender(<HookVote onProceedToTimeline={proceed} />);
    expect(screen.getAllByRole('tab')).toHaveLength(10);
  });

  it('stops at zero and restarts the rebus timer on demand', () => {
    vi.useFakeTimers();
    render(<HookVote durationMode="25m" onProceedToTimeline={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: 'Bắt đầu đếm ngược' }));
    act(() => vi.advanceTimersByTime(11_000));
    expect(screen.getByText('00s')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Bắt đầu đếm ngược' }));
    expect(screen.getByText('10s')).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1_000));
    expect(screen.getByText('09s')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: '4' }));
    expect(screen.getByText('10s')).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(2_000));
    expect(screen.getByText('10s')).toBeInTheDocument();
  });

  it('shows a readable clue on image failure and tries the next image', () => {
    const { rerender } = render(<RebusIllustration id="ao-dai" />);
    const shirt = screen.getByRole('img', { name: 'Chiếc áo' });
    expect(shirt).toHaveAttribute('src', '/assets/rebus/ao.jpg');
    fireEvent.error(shirt);
    expect(screen.queryByRole('img', { name: 'Chiếc áo' })).not.toBeInTheDocument();
    expect(screen.getByText('Chiếc áo')).toBeInTheDocument();
    rerender(<RebusIllustration id="bong-da" />);
    expect(screen.getByRole('img', { name: 'Quả bóng' })).toBeInTheDocument();
  });
});

describe('Crossword safeguards', () => {
  it('sanitizes stored fields independently without exposing an answer', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
      version: 3,
      activeRowId: 'cw2',
      revealedRowIds: ['cw3', 'cw3', 'removed-row', null],
      revealedHintIds: 'cw2',
      revealedCells: { cw2: [0, 0, '1', 2, -1, 7, 1.5], cw3: false, removed: [0] },
      verticalRevealed: 'true',
    }));
    render(<QuizGame />);
    expect(screen.getByRole('heading', {
      name: 'Trong phong trào cứu đói năm 1945, nhân dân phá nơi chứa lương thực nào để lấy thóc chia cho người đói?',
    })).toBeInTheDocument();
    expect(screen.getByText(/Hàng ngang số 2 · 7 chữ cái/)).toBeInTheDocument();
    expect(screen.queryByText(/KHO THÓC/i)).not.toBeInTheDocument();
    expect(screen.queryByText('ĐỘC LẬP')).not.toBeInTheDocument();
    expect(screen.getByText(/Đã mở: 1\/6 hàng/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Hàng 2, ô 1: K' })).toHaveTextContent('K');
    expect(screen.getByRole('button', { name: 'Hàng 2, ô 3' })).toBeEmptyDOMElement();
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!)).toMatchObject({
      activeRowId: 'cw2',
      revealedRowIds: ['cw3'],
      revealedHintIds: [],
      revealedCells: { cw2: [0] },
      verticalRevealed: false,
    });
  });

  it('keeps the game interactive when storage reads and writes fail', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked'); });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked'); });
    render(<QuizGame />);
    fireEvent.click(screen.getByRole('button', { name: 'Mở ô chữ hàng 1' }));
    expect(screen.getByText(/Đáp án: BA ĐÌNH/)).toBeInTheDocument();
  });

  it('traps modal focus, preserves progress on Escape, and persists a confirmed reset', () => {
    vi.useFakeTimers();
    const { unmount } = render(<QuizGame />);
    fireEvent.click(screen.getByRole('button', { name: 'Mở ô chữ hàng 1' }));
    fireEvent.click(screen.getByRole('button', { name: 'Chạy đồng hồ' }));
    act(() => vi.advanceTimersByTime(1_000));
    expect(screen.getByText('14s')).toBeInTheDocument();

    const reset = screen.getByRole('button', { name: 'Reset' });
    fireEvent.click(reset);
    const dialog = screen.getByRole('dialog', { name: 'Xác nhận đặt lại trò chơi' });
    const cancel = within(dialog).getByRole('button', { name: 'Hủy' });
    const confirm = within(dialog).getByRole('button', { name: 'Xác nhận Reset' });
    expect(dialog).toHaveAttribute('open');
    expect(cancel).toHaveFocus();
    fireEvent.keyDown(cancel, { key: 'Tab', shiftKey: true });
    expect(confirm).toHaveFocus();
    fireEvent.keyDown(confirm, { key: 'Escape' });
    expect(dialog).not.toHaveAttribute('open');
    expect(reset).toHaveFocus();
    expect(screen.getByText(/Đáp án: BA ĐÌNH/)).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(2_000));
    expect(screen.getByText('14s')).toBeInTheDocument();

    fireEvent.click(reset);
    fireEvent.click(within(dialog).getByRole('button', { name: 'Xác nhận Reset' }));
    expect(reset).toHaveFocus();
    expect(screen.getByText('15s')).toBeInTheDocument();
    unmount();
    render(<QuizGame />);
    expect(screen.getByText(/Đã mở: 0\/6 hàng/)).toBeInTheDocument();
    expect(screen.queryByText(/Đáp án: BA ĐÌNH/)).not.toBeInTheDocument();
  });
});
