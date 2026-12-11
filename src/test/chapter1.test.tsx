import { describe, expect, it, beforeEach } from 'vitest';
import { act } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { App } from '../app/App';
import { parseHash, getTargetHash } from '../hooks/usePresentation';
import { IMAGES_MAP } from '../data/images';

describe('Chapter 1 Multi-Slide Navigation & Interactions', () => {
  beforeEach(() => {
    window.location.hash = '';
  });

  it('opens Slide 1/5 directly via #/c1 and supports interactive 3-milestone timeline', async () => {
    window.location.hash = '#/c1';
    render(<App />);

    expect(await screen.findByRole('heading', { name: /Bối cảnh thế giới \(1939–1940\)/i })).toBeInTheDocument();
    expect(screen.getByText('01 / 05')).toBeInTheDocument();
    expect(screen.getByText(/Chiến tranh thế giới thứ hai bùng nổ tại châu Âu/i)).toBeInTheDocument();

    // Click 06/1940 milestone on interactive Slide 1 timeline
    fireEvent.click(screen.getByRole('tab', { name: /06\/1940/i }));
    expect(await screen.findByText(/Nước Pháp thất bại và đầu hàng phát xít Đức/i)).toBeInTheDocument();

    // Click 09/1940 milestone on interactive Slide 1 timeline
    fireEvent.click(screen.getByRole('tab', { name: /09\/1940/i }));
    expect(await screen.findByText(/Phát xít Nhật tiến vào Đông Dương/i)).toBeInTheDocument();
  });

  it('navigates forward through all 5 slides of Chapter 1 into Chapter 2 and backward seamlessly', async () => {
    window.location.hash = '#/c1';
    render(<App />);

    // Slide 1 -> Slide 2
    expect(await screen.findByText('01 / 05')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByRole('heading', { name: /Việt Nam: “Một cổ hai tròng” Pháp – Nhật/i })).toBeInTheDocument();
    expect(screen.getByText('02 / 05')).toBeInTheDocument();

    // Slide 2 -> Slide 3
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByRole('heading', { name: /Tại sao phải chuyển hướng chiến lược\?/i })).toBeInTheDocument();
    expect(screen.getByText('03 / 05')).toBeInTheDocument();

    // Slide 3 -> Slide 4
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByRole('heading', { name: /Hội nghị Trung ương lần thứ 6 \(11\/1939\)/i })).toBeInTheDocument();
    expect(screen.getByText(/Tổng Bí thư Nguyễn Văn Cừ/i)).toBeInTheDocument();
    expect(screen.getByText(/Bà Điểm, Hóc Môn, Gia Định/i)).toBeInTheDocument();
    expect(screen.getByText('04 / 05')).toBeInTheDocument();

    // Slide 4 -> Slide 5
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByRole('heading', { name: /Hội nghị Trung ương lần thứ 7 \(11\/1940\)/i })).toBeInTheDocument();
    expect(screen.getByText(/Duy trì lực lượng Bắc Sơn/i)).toBeInTheDocument();
    expect(screen.getByText(/Chủ trương hoãn khởi nghĩa Nam Kỳ/i)).toBeInTheDocument();
    expect(screen.getByText(/TW lần thứ 6 · MỞ ĐẦU/i)).toBeInTheDocument();
    expect(screen.getByText(/TW lần thứ 7 · TIẾP TỤC/i)).toBeInTheDocument();
    expect(screen.getByText(/TW lần thứ 8 · HOÀN CHỈNH/i)).toBeInTheDocument();

    // Slide 5 -> Chapter 2
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByRole('heading', { name: /Hội nghị Trung ương lần thứ 8 và Việt Minh/i })).toBeInTheDocument();

    // Reverse from Chapter 2 -> enters Chapter 1 at Slide 5/5
    fireEvent.click(screen.getByRole('button', { name: /Màn hình trước/i }));
    expect(await screen.findByRole('heading', { name: /Hội nghị Trung ương lần thứ 7 \(11\/1940\)/i })).toBeInTheDocument();
    expect(screen.getByText('05 / 05')).toBeInTheDocument();
  }, 15000);

  it('supports keyboard ArrowRight / ArrowLeft and Research Mode tabs in Chapter 1', async () => {
    window.location.hash = '#/c1';
    render(<App />);

    expect(await screen.findByText('01 / 05')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(await screen.findByText('02 / 05')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(await screen.findByText('01 / 05')).toBeInTheDocument();

    // Switch to Research Mode and check tabs
    fireEvent.click(screen.getByRole('button', { name: /Nghiên cứu/i }));
    expect(await screen.findByText(/Nghiên cứu chuyên sâu · Chapter 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Chi tiết 5 mốc sự kiện thuộc Chapter 1/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Phần B: Kịch bản 5 slide/i }));
    expect(screen.getByText(/Slide 4 \(Hội nghị Trung ương lần thứ 6/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Phần C: Nguồn & Tư liệu/i }));
    expect(screen.getByText(/Xuất xứ tư liệu hình ảnh sử dụng trong Chapter 1/i)).toBeInTheDocument();
  });

  it('parses Chapter 1 hash URLs safely and handles hashchange events', async () => {
    expect(parseHash('#/c1')).toEqual({ scene: 'c1', c1Slide: 0, c3Slide: 0 });
    expect(parseHash('#/c1?slide=3')).toEqual({ scene: 'c1', c1Slide: 2, c3Slide: 0 });
    expect(parseHash('#/c1/5')).toEqual({ scene: 'c1', c1Slide: 4, c3Slide: 0 });
    expect(parseHash('#/c1?slide=99')).toEqual({ scene: 'c1', c1Slide: 0, c3Slide: 0 });
    expect(getTargetHash('c1', 0)).toBe('#/c1');
    expect(getTargetHash('c1', 3)).toBe('#/c1?slide=4');

    window.location.hash = '#/c1';
    render(<App />);
    expect(await screen.findByText('01 / 05')).toBeInTheDocument();

    act(() => {
      window.location.hash = '#/c1?slide=4';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(await screen.findByText('04 / 05')).toBeInTheDocument();
  });

  it('contains credited historical image assets for Chapter 1', () => {
    for (const id of ['ww2-1939', 'france-1940', 'ww2-context', 'nguyen-van-cu']) {
      const img = IMAGES_MAP[id];
      expect(img).toBeDefined();
      expect(img.credit).toBeTruthy();
      expect(img.src).toBeTruthy();
      expect(img.sourceUrl).toMatch(/^https:\/\//);
    }
  });
});
