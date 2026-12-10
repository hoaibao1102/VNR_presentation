import { describe, expect, it, beforeEach } from 'vitest';
import { act } from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { App } from '../app/App';
import { parseHash, getTargetHash } from '../hooks/usePresentation';
import { IMAGES_MAP } from '../data/images';

describe('Chapter 3 Multi-Slide Navigation (TC-01 to TC-20)', () => {
  beforeEach(() => {
    window.location.hash = '';
  });

  it('TC-01: Directly access Chapter 3 (#/c3) and verify Slide 1/3 is displayed', async () => {
    window.location.hash = '#/c3';
    render(<App />);

    expect(await screen.findByText(/Các cuộc khởi nghĩa tiêu biểu/i)).toBeInTheDocument();
    expect(screen.getByText(/Cách mạng đã chuẩn bị những gì để giành chính quyền\?/i)).toBeInTheDocument();
    expect(screen.getByText('01 / 03')).toBeInTheDocument();
    expect(screen.getByText(/Khởi nghĩa Bắc Sơn/i)).toBeInTheDocument();
    expect(screen.getByText(/Khởi nghĩa Nam Kỳ/i)).toBeInTheDocument();
    expect(screen.getByText(/Binh biến Đô Lương/i)).toBeInTheDocument();
  });

  it('TC-02 to TC-05: Forward navigation C2 -> C3 Slide 1 -> Slide 2 -> Slide 3 -> C4', async () => {
    window.location.hash = '#/c2?slide=4';
    render(<App />);

    expect(
      await screen.findByRole('heading', { name: /Hội nghị Trung ương VIII và Việt Minh/i })
    ).toBeInTheDocument();

    // Next on C2 -> C3 Slide 1/3 (TC-02)
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByText(/Các cuộc khởi nghĩa tiêu biểu/i)).toBeInTheDocument();
    expect(screen.getByText('01 / 03')).toBeInTheDocument();

    // Verify 1944 milestone active
    const timelineNav = screen.getByLabelText(/Trục thời gian 7 mốc lớn/i);
    const m1944 = within(timelineNav).getByRole('button', { name: /1944/i });
    expect(m1944).toHaveAttribute('aria-current', 'step');

    // Next on Slide 1/3 -> Slide 2/3 (TC-03)
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByText(/Chuẩn bị ba loại lực lượng và điều kiện/i)).toBeInTheDocument();
    expect(screen.getByText('02 / 03')).toBeInTheDocument();
    expect(screen.getByText(/1\. Lực lượng chính trị/i)).toBeInTheDocument();
    expect(screen.getByText(/2\. Lực lượng vũ trang/i)).toBeInTheDocument();
    expect(screen.getByText(/3\. Căn cứ địa cách mạng/i)).toBeInTheDocument();
    expect(m1944).toHaveAttribute('aria-current', 'step');

    // Next on Slide 2/3 -> Slide 3/3 (TC-04)
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByText(/Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân/i)).toBeInTheDocument();
    expect(screen.getByText('03 / 03')).toBeInTheDocument();
    expect(screen.getByText('22/12/1944')).toBeInTheDocument();
    expect(screen.getByText('34 CHIẾN SĨ')).toBeInTheDocument();
    expect(screen.getByText(/Phai Khắt/i)).toBeInTheDocument();
    expect(screen.getByText(/Nà Ngần/i)).toBeInTheDocument();
    expect(m1944).toHaveAttribute('aria-current', 'step');

    // Next on Slide 3/3 -> Chapter 4 (TC-05)
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(
      await screen.findByRole('heading', { name: /Cao trào kháng Nhật/i })
    ).toBeInTheDocument();
  });

  it('TC-06 to TC-09: Backward navigation C4 -> C3 Slide 3 -> Slide 2 -> Slide 1 -> C2', async () => {
    window.location.hash = '#/c4';
    render(<App />);

    expect(
      await screen.findByRole('heading', { name: /Cao trào kháng Nhật/i })
    ).toBeInTheDocument();

    // Prev from C4 -> enters C3 at Slide 3/3 (TC-06)
    fireEvent.click(screen.getByRole('button', { name: /Màn hình trước/i }));
    expect(await screen.findByText(/Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân/i)).toBeInTheDocument();
    expect(screen.getByText('03 / 03')).toBeInTheDocument();

    const timelineNav = screen.getByLabelText(/Trục thời gian 7 mốc lớn/i);
    const m1944 = within(timelineNav).getByRole('button', { name: /1944/i });
    expect(m1944).toHaveAttribute('aria-current', 'step');

    // Prev on Slide 3/3 -> Slide 2/3 (TC-07)
    fireEvent.click(screen.getByRole('button', { name: /Màn hình trước/i }));
    expect(await screen.findByText(/Chuẩn bị ba loại lực lượng và điều kiện/i)).toBeInTheDocument();
    expect(screen.getByText('02 / 03')).toBeInTheDocument();
    expect(m1944).toHaveAttribute('aria-current', 'step');

    // Prev on Slide 2/3 -> Slide 1/3 (TC-08)
    fireEvent.click(screen.getByRole('button', { name: /Màn hình trước/i }));
    expect(await screen.findByText(/Các cuộc khởi nghĩa tiêu biểu/i)).toBeInTheDocument();
    expect(screen.getByText('01 / 03')).toBeInTheDocument();
    expect(m1944).toHaveAttribute('aria-current', 'step');

    // Prev on Slide 1/3 -> Chapter 2 (TC-09)
    fireEvent.click(screen.getByRole('button', { name: /Màn hình trước/i }));
    expect(
      await screen.findByRole('heading', { name: /Hội nghị Trung ương VIII và Việt Minh/i })
    ).toBeInTheDocument();
  });

  it('TC-10: Complete sequence using ArrowRight and ArrowLeft keyboard shortcuts', async () => {
    window.location.hash = '#/c2?slide=4';
    render(<App />);

    expect(
      await screen.findByRole('heading', { name: /Hội nghị Trung ương VIII và Việt Minh/i })
    ).toBeInTheDocument();

    // ArrowRight -> C3 Slide 1
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(await screen.findByText(/Các cuộc khởi nghĩa tiêu biểu/i)).toBeInTheDocument();
    expect(screen.getByText('01 / 03')).toBeInTheDocument();

    // ArrowRight -> C3 Slide 2
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(await screen.findByText(/Chuẩn bị ba loại lực lượng và điều kiện/i)).toBeInTheDocument();
    expect(screen.getByText('02 / 03')).toBeInTheDocument();

    // ArrowRight -> C3 Slide 3
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(await screen.findByText(/Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân/i)).toBeInTheDocument();
    expect(screen.getByText('03 / 03')).toBeInTheDocument();

    // ArrowRight -> C4
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(
      await screen.findByRole('heading', { name: /Cao trào kháng Nhật/i })
    ).toBeInTheDocument();

    // ArrowLeft -> C3 Slide 3
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(await screen.findByText(/Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân/i)).toBeInTheDocument();
    expect(screen.getByText('03 / 03')).toBeInTheDocument();

    // ArrowLeft -> C3 Slide 2
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(await screen.findByText(/Chuẩn bị ba loại lực lượng và điều kiện/i)).toBeInTheDocument();
    expect(screen.getByText('02 / 03')).toBeInTheDocument();

    // ArrowLeft -> C3 Slide 1
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(await screen.findByText(/Các cuộc khởi nghĩa tiêu biểu/i)).toBeInTheDocument();
    expect(screen.getByText('01 / 03')).toBeInTheDocument();

    // ArrowLeft -> C2
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(
      await screen.findByRole('heading', { name: /Hội nghị Trung ương VIII và Việt Minh/i })
    ).toBeInTheDocument();
  });

  it('TC-11 to TC-13: 1944 milestone remains active and clicking does not unexpectedly reset slide', async () => {
    window.location.hash = '#/c1';
    render(<App />);

    const timelineNav = await screen.findByLabelText(/Trục thời gian 7 mốc lớn/i);
    const m1944 = within(timelineNav).getByRole('button', { name: /1944/i });

    // TC-12: Click 1944 from another chapter -> opens Slide 1/3
    fireEvent.click(m1944);
    expect(await screen.findByText(/Các cuộc khởi nghĩa tiêu biểu/i)).toBeInTheDocument();
    expect(screen.getByText('01 / 03')).toBeInTheDocument();
    expect(m1944).toHaveAttribute('aria-current', 'step');

    // Advance to Slide 2/3
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByText(/Chuẩn bị ba loại lực lượng và điều kiện/i)).toBeInTheDocument();
    expect(screen.getByText('02 / 03')).toBeInTheDocument();
    expect(m1944).toHaveAttribute('aria-current', 'step');

    // TC-13: Click 1944 while already on Slide 2/3 -> DOES NOT reset to Slide 1/3
    fireEvent.click(m1944);
    expect(screen.getByText(/Chuẩn bị ba loại lực lượng và điều kiện/i)).toBeInTheDocument();
    expect(screen.getByText('02 / 03')).toBeInTheDocument();
    expect(m1944).toHaveAttribute('aria-current', 'step');
  });

  it('TC-14 & TC-17: URL hash parsing, slide parameters and out-of-range safety', () => {
    // Normal hash
    expect(parseHash('#/c3')).toEqual({ scene: 'c3', c3Slide: 0 });
    expect(parseHash('#/c3?slide=1')).toEqual({ scene: 'c3', c3Slide: 0 });
    expect(parseHash('#/c3?slide=2')).toEqual({ scene: 'c3', c3Slide: 1 });
    expect(parseHash('#/c3?slide=3')).toEqual({ scene: 'c3', c3Slide: 2 });
    expect(parseHash('#/c3/1')).toEqual({ scene: 'c3', c3Slide: 0 });
    expect(parseHash('#/c3/2')).toEqual({ scene: 'c3', c3Slide: 1 });
    expect(parseHash('#/c3/3')).toEqual({ scene: 'c3', c3Slide: 2 });

    // TC-17: Out of range or invalid parameters safe fallback
    expect(parseHash('#/c3?slide=99')).toEqual({ scene: 'c3', c3Slide: 0 });
    expect(parseHash('#/c3?slide=-1')).toEqual({ scene: 'c3', c3Slide: 0 });
    expect(parseHash('#/c3?slide=abc')).toEqual({ scene: 'c3', c3Slide: 0 });
    expect(parseHash('#/c3/999')).toEqual({ scene: 'c3', c3Slide: 0 });

    // Target hash generator
    expect(getTargetHash('c3', 0)).toBe('#/c3');
    expect(getTargetHash('c3', 1)).toBe('#/c3?slide=2');
    expect(getTargetHash('c3', 2)).toBe('#/c3?slide=3');
    expect(getTargetHash('c4', 0)).toBe('#/c4');
  });

  it('TC-15: Browser Back and Forward hash changes navigate internal slides', async () => {
    window.location.hash = '#/c3';
    render(<App />);

    expect(await screen.findByText('01 / 03')).toBeInTheDocument();

    // User navigates forward via URL/history to slide 2
    act(() => {
      window.location.hash = '#/c3?slide=2';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(await screen.findByText('02 / 03')).toBeInTheDocument();

    // User navigates forward via URL/history to slide 3
    act(() => {
      window.location.hash = '#/c3?slide=3';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(await screen.findByText('03 / 03')).toBeInTheDocument();

    // User presses Browser Back to slide 2
    act(() => {
      window.location.hash = '#/c3?slide=2';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(await screen.findByText('02 / 03')).toBeInTheDocument();

    // User presses Browser Back to slide 1
    act(() => {
      window.location.hash = '#/c3';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });
    expect(await screen.findByText('01 / 03')).toBeInTheDocument();
  });

  it('TC-18: Seamless navigation across all chapters c1 to c6 and game/ai/end', async () => {
    window.location.hash = '#/c1';
    render(<App />);

    // Chapter 1 (5 slides)
    expect(await screen.findByText('01 / 05')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByText('02 / 05')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByText('03 / 05')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByText('04 / 05')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByText('05 / 05')).toBeInTheDocument();

    // Chapter 1 Slide 5 -> Chapter 2
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByRole('heading', { name: /Hội nghị Trung ương VIII và Việt Minh/i })).toBeInTheDocument();

    for (const heading of ['Sáu quyết định của Hội nghị Trung ương VIII', 'Sự ra đời của Mặt trận Việt Minh', 'Ý nghĩa và chuyển tiếp']) {
      fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
      expect(await screen.findByRole('heading', { name: heading })).toBeInTheDocument();
    }

    // Chapter 2 -> Chapter 3 Slide 1
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByText('01 / 03')).toBeInTheDocument();

    // Chapter 3 Slide 1 -> Slide 2
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByText('02 / 03')).toBeInTheDocument();

    // Chapter 3 Slide 2 -> Slide 3
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByText('03 / 03')).toBeInTheDocument();

    // Chapter 3 Slide 3 -> Chapter 4
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByRole('heading', { name: /Cao trào kháng Nhật/i })).toBeInTheDocument();

    // Chapter 4 -> Chapter 5
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByRole('heading', { name: /Tổng khởi nghĩa Tháng Tám/i })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Hiện vật Quân lệnh số 1/i })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Di tích Đình Tân Trào/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByRole('heading', { name: /Thời cơ ngàn năm có một/i })).toBeInTheDocument();
    expect(window.location.hash).toBe('#/c5?slide=1');

    // Chapter 5 slides and the 2 September conclusion
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByRole('heading', { name: /Quyết định tại Tân Trào/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByRole('heading', { name: /Nhân dân giành chính quyền/i })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Phủ Khâm sai/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByRole('heading', { name: /Tuyên ngôn Độc lập/i })).toBeInTheDocument();
    const timelineNav = screen.getByLabelText(/Trục thời gian 7 mốc lớn/i);
    expect(within(timelineNav).getByRole('button', { name: /02\/09/i })).toHaveAttribute('aria-current', 'step');

    // Chapter 5 -> Chapter 6
    fireEvent.click(screen.getByRole('button', { name: /Màn hình tiếp theo/i }));
    expect(await screen.findByRole('heading', { name: /Ý nghĩa, bài học và liên hệ/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Màn hình trước/i }));
    expect(await screen.findByRole('heading', { name: /Tuyên ngôn Độc lập/i })).toBeInTheDocument();
  });

  it('TC-19 & TC-20: Single key advance, Presentation/Research mode toggle, and Fullscreen shortcut', async () => {
    window.location.hash = '#/c3';
    render(<App />);

    expect(await screen.findByText('01 / 03')).toBeInTheDocument();

    // Space advances exactly one slide (TC-19)
    fireEvent.keyDown(window, { key: ' ' });
    expect(await screen.findByText('02 / 03')).toBeInTheDocument();

    // Toggle to Research mode (TC-20)
    fireEvent.click(screen.getByRole('button', { name: /Nghiên cứu/i }));
    expect(await screen.findByText(/Nghiên cứu chuyên sâu · Chapter 3/i)).toBeInTheDocument();
    expect(screen.getByText(/Phần A: Phân tích chuyên sâu/i)).toBeInTheDocument();
    expect(screen.getByText(/Phần B: Kịch bản 8 phút/i)).toBeInTheDocument();
    expect(screen.getByText(/Phần C: Nguồn kiểm chứng/i)).toBeInTheDocument();

    // Toggle back to Presentation mode
    fireEvent.click(screen.getByRole('button', { name: /Chiếu/i }));
    expect(await screen.findByText('02 / 03')).toBeInTheDocument();

    // Fullscreen key shortcut F does not crash
    fireEvent.keyDown(window, { key: 'f' });
  });

  it('TC-16: Rapid alternating Next and Previous does not corrupt state', async () => {
    window.location.hash = '#/c3';
    render(<App />);

    expect(await screen.findByText('01 / 03')).toBeInTheDocument();

    const nextBtn = screen.getByRole('button', { name: /Màn hình tiếp theo/i });
    const prevBtn = screen.getByRole('button', { name: /Màn hình trước/i });

    // Rapid Next -> Next -> Prev -> Next -> Prev
    fireEvent.click(nextBtn); // -> Slide 2
    fireEvent.click(nextBtn); // -> Slide 3
    fireEvent.click(prevBtn); // -> Slide 2
    fireEvent.click(nextBtn); // -> Slide 3
    fireEvent.click(prevBtn); // -> Slide 2
    fireEvent.click(prevBtn); // -> Slide 1

    expect(screen.getByText('01 / 03')).toBeInTheDocument();
    expect(screen.getByText(/Các cuộc khởi nghĩa tiêu biểu/i)).toBeInTheDocument();
  });
});

describe('Chapter 3 Content, Historical Accuracy & Images (TC-21 to TC-30)', () => {
  it('TC-21 to TC-25: Contains all 4 verified historical images with correct attributions and provenance', () => {
    // 1. Bac Son
    const bacSon = IMAGES_MAP['bacson-1940'];
    expect(bacSon).toBeDefined();
    expect(bacSon.src).toBe('/assets/history/bacson-1940.png');
    expect(bacSon.caption).toMatch(/Khởi nghĩa Bắc Sơn/i);
    expect(bacSon.rights).toBe('verified');

    // 2. Nam Ky
    const namKy = IMAGES_MAP['namky-1940'];
    expect(namKy).toBeDefined();
    expect(namKy.src).toBe('/assets/history/namky-1940.png');
    expect(namKy.caption).toMatch(/Khởi nghĩa Nam Kỳ/i);
    expect(namKy.rights).toBe('verified');

    // 3. Do Luong
    const doLuong = IMAGES_MAP['doluong-1941'];
    expect(doLuong).toBeDefined();
    expect(doLuong.src).toBe('/assets/history/doluong-1941.png');
    expect(doLuong.caption).toMatch(/Binh biến Đô Lương/i);
    expect(doLuong.rights).toBe('verified');

    // 4. VNTTGPQ
    const vnttgpq = IMAGES_MAP['vnttgpq-doc1'];
    expect(vnttgpq).toBeDefined();
    expect(vnttgpq.src).toBe('/assets/history/vnttgpq-doc1.png');
    expect(vnttgpq.caption).toMatch(/Đội Việt Nam Tuyên truyền Giải phóng quân/i);
    expect(vnttgpq.rights).toBe('verified');
  });

  it('TC-26 to TC-30: Renders exact historical terminology, exact spelling Phai Khắt – Nà Ngần, and chapter synthesis', async () => {
    window.location.hash = '#/c3?slide=3';
    render(<App />);

    expect(await screen.findByText('03 / 03')).toBeInTheDocument();
    expect(screen.getByText('22/12/1944')).toBeInTheDocument();
    expect(screen.getByText('34 CHIẾN SĨ')).toBeInTheDocument();

    // Exact spelling: Phai Khắt and Nà Ngần
    expect(screen.getByText(/Phai Khắt/i)).toBeInTheDocument();
    expect(screen.getByText(/Nà Ngần/i)).toBeInTheDocument();

    // Central analytical question & answer
    expect(screen.getByText(/Tại sao 34 người mang ý nghĩa lịch sử lớn\?/i)).toBeInTheDocument();
    expect(screen.getByText(/Đặt nền móng cho lực lượng quân sự chủ lực có tổ chức/i)).toBeInTheDocument();

    // Chapter 3 synthesis
    expect(screen.getByText(/Tổng kết: Cách mạng đã chuẩn bị những gì\?/i)).toBeInTheDocument();
    expect(screen.getByText(/Sự chuẩn bị lực lượng ➔ Thực lực cách mạng/i)).toBeInTheDocument();

    // Transition to Chapter 4
    expect(screen.getByText(/Đêm 09\/03\/1945 – Nhật đảo chính Pháp/i)).toBeInTheDocument();
  });
});
