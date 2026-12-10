import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../app/App';
import { ArchiveImage } from '../components/ArchiveImage';
import { EVENTS_MAP } from '../data/events';
import { parseHash } from '../hooks/usePresentation';

function open(hash: string) {
  window.history.replaceState(null, '', hash);
  render(<App />);
}

describe('Final QC: deep links and Chapter 4–6', () => {
  it('resolves event-only and legacy links to the intended slide', () => {
    expect(parseHash('#/c1?event=tw6').c1Slide).toBe(3);
    expect(parseHash('#/c3?event=army').c3Slide).toBe(2);
    expect(parseHash('#/c4?event=directive').c4Slide).toBe(0);
    expect(parseHash('#/c4?event=bato').c4Slide).toBe(2);
    expect(parseHash('#/c5?event=surrender').c5Step).toBe(1);
    expect(parseHash('#/c5?slide=3&event=independence').c5Step).toBe(4);
    expect(parseHash('#/c6?slide=2bad').c6Slide).toBe(0);
  });

  it('keeps Japan as a real timeline selection on C1, including on deep link', async () => {
    open('#/c1?event=japan');
    expect(await screen.findByText('3/3')).toBeInTheDocument();
    expect(screen.getByText('01 / 05')).toBeInTheDocument();
  });

  it('shows the 12 March Directive and preserves it when switching to Research', async () => {
    open('#/c4?event=directive');
    expect(await screen.findByText(/Ban Thường vụ Trung ương ban hành Chỉ thị/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Nghiên cứu' }));
    expect(await screen.findByText(/Chi tiết mốc 12\/03\/1945/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Chiếu' }));
    expect(await screen.findByText(/Ban Thường vụ Trung ương ban hành Chỉ thị/i)).toBeInTheDocument();
  });

  it('uses the data date for C5 and keeps 2 September on its own step', async () => {
    open('#/c5?event=abdication');
    expect(await screen.findByRole('heading', { name: 'Nhân dân giành chính quyền' })).toBeInTheDocument();
    expect(screen.getByText('30/8', { selector: 'time' })).toHaveAttribute(
      'dateTime', EVENTS_MAP.abdication.dateLabel.split('/').reverse().join('-'),
    );
    fireEvent.keyDown(window, { key: 'PageDown' });
    expect(await screen.findByRole('heading', { name: 'Tuyên ngôn Độc lập' })).toBeInTheDocument();
    expect(window.location.hash).toBe('#/c5?slide=3&event=independence');
  });

  it('makes all three C6 parts reachable, with the primary source on the final slide', async () => {
    open('#/c6');
    expect(screen.getByRole('heading', { name: 'Nguyên nhân và ý nghĩa' })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(screen.getByRole('heading', { name: 'Bài học kinh nghiệm' })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(screen.getByRole('heading', { name: 'Liên hệ thực tiễn' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Cổng Thông tin điện tử Chính phủ/i })).toHaveAttribute('href', expect.stringContaining('chinhphu.vn'));
  });

  it('keeps navigation inactive when zoom is open and restores focus on Escape', async () => {
    open('#/c1');
    const zoom = (await screen.findAllByRole('button', { name: /phóng to/i }))[0];
    zoom.focus();
    fireEvent.click(zoom);
    const dialog = screen.getByRole('dialog');
    fireEvent.keyDown(within(dialog).getByRole('button', { name: /đóng/i }), { key: 'ArrowRight' });
    expect(window.location.hash).toBe('#/c1');
    fireEvent.keyDown(within(dialog).getByRole('button', { name: /đóng/i }), { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(zoom).toHaveFocus();
  });

  it('preloads local archive URLs for the active and next chapter', () => {
    const images = vi.spyOn(window, 'Image').mockImplementation(function () {
      return document.createElement('img');
    });
    try {
      open('#/c2');
      const urls = images.mock.results.map(({ value }) => (value as HTMLImageElement).getAttribute('src'));
      expect(urls).toContain('/assets/history/tw8-site.jpg');
      expect(urls).toContain('/assets/history/bacson-1940.png');
      expect(urls.every((url) => url?.startsWith('/assets/history/'))).toBe(true);
    } finally {
      images.mockRestore();
    }
  });

  it('shows a readable fallback for a broken archive image without blocking the next image', () => {
    const { rerender } = render(<ArchiveImage src="/missing.jpg" alt="Ảnh A" sourceUrl="https://example.com/archive" />);
    fireEvent.error(screen.getByRole('img', { name: 'Ảnh A' }));
    expect(screen.getByRole('status')).toHaveTextContent('Không tải được ảnh: Ảnh A');
    expect(screen.getByRole('link', { name: 'Xem nguồn gốc' })).toHaveAttribute('href', 'https://example.com/archive');
    rerender(<ArchiveImage src="/next.jpg" alt="Ảnh B" />);
    expect(screen.getByRole('img', { name: 'Ảnh B' })).toHaveAttribute('src', '/next.jpg');
  });
});
