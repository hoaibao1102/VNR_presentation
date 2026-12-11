import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../app/App';

describe('Phần 02 · Đoàn Đình Huy', () => {
  it('follows the speaking cues within one chapter and hands off to Chapter 3', async () => {
    window.history.replaceState(null, '', '#/c2');
    render(<App />);

    expect(await screen.findByRole('heading', { name: 'Từ chuyển hướng đến Hội nghị Trung ương lần thứ 8' })).toBeInTheDocument();
    expect(screen.getByText('3:20')).toBeInTheDocument();
    expect(screen.getByText(/TW lần thứ 6.*mở đầu.*TW lần thứ 7.*tiếp tục.*TW lần thứ 8.*hoàn chỉnh/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /lán Khuổi Nậm/i })).toBeInTheDocument();

    const selector = screen.getByRole('group', { name: 'Mạch trình bày phần 02' });
    expect(within(selector).getAllByRole('button').map((button) => button.textContent)).toEqual([
      'Bối cảnh', 'Quyết định', 'Việt Minh', 'Ý nghĩa',
    ]);
    fireEvent.click(within(selector).getByRole('button', { name: 'Quyết định' }));
    expect(screen.getByRole('img', { name: /Nghị quyết Hội nghị Trung ương lần thứ 8/i })).toBeInTheDocument();
    expect(screen.queryByRole('img', { name: /lán Khuổi Nậm/i })).not.toBeInTheDocument();
    const decisions = screen.getByRole('list', { name: 'Sáu quyết định của Hội nghị Trung ương lần thứ 8' });
    const decisionTitles = within(decisions).getAllByRole('listitem').map((item) => item.querySelector('strong')?.textContent);
    expect(decisionTitles).toEqual([
      '1.Giải phóng dân tộc lên hàng đầu',
      '2.Tạm gác khẩu hiệu cách mạng ruộng đất triệt để',
      '3.Giải quyết vấn đề dân tộc trong từng nước Đông Dương',
      '4.Thành lập Mặt trận Việt Minh',
      '5.Chuẩn bị khởi nghĩa vũ trang',
      '6.Thành lập nhà nước dân chủ cộng hòa',
    ]);
    expect(within(decisions).getByText(/tập hợp cả địa chủ yêu nước/i)).toBeInTheDocument();
    expect(within(decisions).getByText(/khởi nghĩa từng phần.*tổng khởi nghĩa/i)).toBeInTheDocument();
    expect(within(decisions).getByText(/Việt Nam, Lào, Campuchia.*quyền dân tộc tự quyết/i)).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(within(selector).getByRole('button', { name: 'Việt Minh' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/19\/5\/1941 · Việt Nam Độc lập Đồng minh/)).toBeInTheDocument();
    expect(screen.getByText(/Việt Minh và các Hội Cứu quốc/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Báo Việt Nam Độc lập số 101/i })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /báo Cứu quốc/i })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(screen.getByRole('heading', { name: 'Ý nghĩa và chuyển tiếp' })).toBeInTheDocument();
    expect(within(selector).getByRole('button', { name: 'Ý nghĩa' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Quá trình chuẩn bị đó đã diễn ra như thế nào?')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Bắc Bộ phủ.*19\/8\/1945/i })).toBeInTheDocument();
    expect(window.location.hash).toBe('#/c2?slide=4');
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(window.location.hash).toBe('#/c2?slide=3');
    expect(screen.getByRole('img', { name: /Báo Việt Nam Độc lập số 101/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Màn hình tiếp theo' }));
    expect(window.location.hash).toBe('#/c2?slide=4');
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(await screen.findByText('01 / 03')).toBeInTheDocument();
    expect(window.location.hash).toBe('#/c3');
  });

  it('opens the previous decisions URL and keeps the topic when toggling research', async () => {
    window.history.replaceState(null, '', '#/c2?slide=2');
    render(<App />);
    expect(await screen.findByRole('heading', { name: 'Sáu quyết định của Hội nghị Trung ương lần thứ 8' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Nghiên cứu' }));
    expect(await screen.findByText('Chi tiết mốc 10–19/05/1941:')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Chiếu' }));
    expect(screen.getByRole('button', { name: 'Quyết định' })).toHaveAttribute('aria-pressed', 'true');
  });

  it.each([
    ['Nguyễn Ái Quốc trở về', 'Từ chuyển hướng đến Hội nghị Trung ương lần thứ 8', '28/01/1941'],
    ['Hội nghị Trung ương lần thứ 8', 'Sáu quyết định của Hội nghị Trung ương lần thứ 8', '10–19/05/1941'],
    ['Thành lập Việt Minh', 'Sự ra đời của Mặt trận Việt Minh', '19/05/1941'],
    ['Chương trình, điều lệ Việt Minh', 'Sự ra đời của Mặt trận Việt Minh', '25/10/1941'],
  ])('opens the speaking topic and retains the research date for %s', async (eventTitle, heading, researchDate) => {
    window.history.replaceState(null, '', '#/timeline');
    render(<App />);
    fireEvent.click(await screen.findByRole('button', { name: /1941.*TW lần thứ 8/i }));
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`${eventTitle}$`, 'i') }));
    fireEvent.click(screen.getByRole('button', { name: /Mở Hội nghị Trung ương lần thứ 8 và Việt Minh/i }));
    expect(await screen.findByRole('heading', { name: heading })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Nghiên cứu' }));
    expect(await screen.findByText(`Chi tiết mốc ${researchDate}:`)).toBeInTheDocument();
  });
});
