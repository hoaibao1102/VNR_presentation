// Speaking cues follow src/docs/HUY_SPEAKER_SCRIPT.md.
export const CHAPTER_2_TOPICS = {
  context: {
    label: 'Bối cảnh',
    title: 'Từ chuyển hướng đến Hội nghị Trung ương lần thứ 8',
    eventId: 'pacbo',
    imageIds: ['tw8-site'],
    cues: [
      ['28/1/1941 · Nguyễn Ái Quốc trở về', 'Sau khoảng 30 năm ở nước ngoài, Người trực tiếp lãnh đạo cách mạng tại Pác Bó, Cao Bằng.'],
      ['Bối cảnh Pháp – Nhật', 'Dưới sự thống trị của thực dân Pháp và phát xít Nhật, mâu thuẫn dân tộc trở nên cấp bách.'],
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
      ['Giải phóng dân tộc lên hàng đầu', 'Pháp – Nhật → mâu thuẫn cấp bách → độc lập là cơ sở cho các quyền lợi khác.'],
      ['Tạm gác khẩu hiệu cách mạng ruộng đất triệt để', 'Tạm gác không phải từ bỏ. Đổi ưu tiên để tránh phân tán và tập hợp cả địa chủ yêu nước.'],
      ['Giải quyết vấn đề dân tộc trong từng nước Đông Dương', 'Việt Nam, Lào, Campuchia: quyền dân tộc tự quyết, tổ chức lực lượng theo hoàn cảnh.'],
      ['Thành lập Mặt trận Việt Minh', 'Tập hợp đông đảo lực lượng yêu nước thành khối đoàn kết dân tộc.'],
      ['Chuẩn bị khởi nghĩa vũ trang', 'Nhiệm vụ trung tâm; dự kiến từ khởi nghĩa từng phần tiến lên tổng khởi nghĩa khi có thời cơ.'],
      ['Thành lập nhà nước dân chủ cộng hòa', 'Định hướng mô hình nhà nước sau khi cách mạng giành thắng lợi.'],
    ],
    takeaway: 'Hoàn chỉnh chuyển hướng từ 1939: ưu tiên giải phóng dân tộc, xác định phương thức đấu tranh và tổ chức lực lượng.',
  },
  vietMinh: {
    label: 'Việt Minh',
    title: 'Sự ra đời của Mặt trận Việt Minh',
    eventId: 'vietminh',
    imageIds: ['c2-viet-nam-doc-lap-101', 'cuuquoc'],
    cues: [
      ['19/5/1941 · Việt Nam Độc lập Đồng minh', 'Mặt trận dân tộc thống nhất do Đảng lãnh đạo.'],
      ['Nhiều lực lượng → một mục tiêu', 'Công nhân, nông dân, trí thức, thanh niên, phụ nữ và các tầng lớp yêu nước cùng hướng tới độc lập dân tộc.'],
      ['Mở rộng phạm vi đoàn kết', 'Nhiều giai cấp, tầng lớp, dân tộc và lợi ích khác nhau, gồm cả người ngoài Đảng và khác quan điểm chính trị.'],
      ['Việt Minh và các Hội Cứu quốc', 'Đưa chủ trương đến với nhân dân → xây dựng lực lượng chính trị → tạo nền tảng chuẩn bị giành chính quyền.'],
    ],
    takeaway: 'TW lần thứ 8 xác định đường lối → Việt Minh tổ chức sức mạnh quần chúng để thực hiện.',
  },
  conclusion: {
    label: 'Ý nghĩa',
    title: 'Ý nghĩa và chuyển tiếp',
    eventId: 'vietminh',
    imageIds: ['c2-hanoi-1945-08-19'],
    cues: [
      ['Đường lối · Hội nghị Trung ương lần thứ 8', 'Đặt giải phóng dân tộc lên hàng đầu.'],
      ['Tổ chức · Mặt trận Việt Minh', 'Tập hợp rộng rãi các lực lượng yêu nước.'],
      ['Tiền đề cho Cách mạng Tháng Tám 1945', 'Đường lối và tổ chức tạo nền tảng. Giành chính quyền còn cần chuẩn bị lâu dài về lực lượng chính trị, lực lượng vũ trang và căn cứ địa.'],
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
