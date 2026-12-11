// Speaking cues follow src/docs/HUY_SPEAKER_SCRIPT.md.
export const CHAPTER_2_TOPICS = {
  context: {
    label: 'Bối cảnh',
    title: 'Từ chuyển hướng đến Hội nghị Trung ương lần thứ 8',
    eventId: 'pacbo',
    imageIds: ['tw8-site'],
    cues: [
      ['28/1/1941 · Nguyễn Ái Quốc trở về', 'Trực tiếp lãnh đạo cách mạng tại Pác Bó, Cao Bằng.'],
      ['Bối cảnh Pháp – Nhật', 'Ách thống trị kép khiến mâu thuẫn dân tộc cấp bách.'],
      ['10–19/5/1941 · Hội nghị Trung ương lần thứ 8', 'Nguyễn Ái Quốc chủ trì tại Pác Bó.'],
    ],
    takeaway: 'TW lần thứ 6 (11/1939) mở đầu → TW lần thứ 7 (11/1940) tiếp tục → TW lần thứ 8 (5/1941) hoàn chỉnh.',
  },
  decisions: {
    label: 'Quyết định',
    title: 'Sáu quyết định của Hội nghị Trung ương lần thứ 8',
    eventId: 'tw8',
    imageIds: ['tw8-resolution'],
    cues: [
      ['Giải phóng dân tộc lên hàng đầu', 'Độc lập dân tộc là nhiệm vụ cấp bách nhất.'],
      ['Tạm gác khẩu hiệu cách mạng ruộng đất triệt để', 'Tránh phân tán, tập hợp cả địa chủ yêu nước.'],
      ['Giải quyết vấn đề dân tộc trong từng nước Đông Dương', 'Việt Nam, Lào, Campuchia: quyền dân tộc tự quyết.'],
      ['Thành lập Mặt trận Việt Minh', 'Tập hợp khối đại đoàn kết toàn dân.'],
      ['Chuẩn bị khởi nghĩa vũ trang', 'Từ khởi nghĩa từng phần tiến lên tổng khởi nghĩa.'],
      ['Thành lập nhà nước dân chủ cộng hòa', 'Định hướng mô hình nhà nước mới sau thắng lợi.'],
    ],
    takeaway: 'Hoàn chỉnh chuyển hướng từ 1939: ưu tiên giải phóng dân tộc và tổ chức lực lượng.',
  },
  vietMinh: {
    label: 'Việt Minh',
    title: 'Sự ra đời của Mặt trận Việt Minh',
    eventId: 'vietminh',
    imageIds: ['c2-viet-nam-doc-lap-101', 'cuuquoc'],
    cues: [
      ['19/5/1941 · Việt Nam Độc lập Đồng minh', 'Mặt trận dân tộc thống nhất do Đảng lãnh đạo.'],
      ['Nhiều lực lượng → một mục tiêu', 'Công nhân, nông dân, trí thức, thanh niên, phụ nữ cùng hướng tới độc lập.'],
      ['Mở rộng phạm vi đoàn kết', 'Bao gồm cả người ngoài Đảng và các tầng lớp yêu nước.'],
      ['Việt Minh và các Hội Cứu quốc', 'Xây dựng lực lượng chính trị, chuẩn bị giành chính quyền.'],
    ],
    takeaway: 'TW lần thứ 8 xác định đường lối → Việt Minh tổ chức sức mạnh quần chúng.',
  },
  conclusion: {
    label: 'Ý nghĩa',
    title: 'Ý nghĩa và chuyển tiếp',
    eventId: 'vietminh',
    imageIds: ['c2-hanoi-1945-08-19'],
    cues: [
      ['Đường lối · Hội nghị Trung ương lần thứ 8', 'Đặt giải phóng dân tộc lên hàng đầu.'],
      ['Tổ chức · Mặt trận Việt Minh', 'Tập hợp rộng rãi lực lượng yêu nước.'],
      ['Tiền đề Cách mạng Tháng Tám 1945', 'Chuẩn bị lực lượng chính trị, vũ trang và căn cứ địa.'],
      ['Quá trình chuẩn bị đó đã diễn ra như thế nào?'],
    ],
    takeaway: 'Xác định đúng mục tiêu – Tập hợp đúng lực lượng.',
  },
};

export type Chapter2Topic = keyof typeof CHAPTER_2_TOPICS;
export const CHAPTER_2_TOPIC_ORDER = Object.keys(CHAPTER_2_TOPICS) as Chapter2Topic[];

export function getChapter2Topic(eventId: string): Chapter2Topic {
  if (eventId === 'tw8') return 'decisions';
  if (eventId === 'vietminh' || eventId === 'program') return 'vietMinh';
  return 'context';
}
