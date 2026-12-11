import type { AIUsageEntry } from '../types/presentation';

export interface TeamMember {
  name: string;
  studentId: string;
  role: string;
  chapterTitle: string;
  duration25m: string;
  duration40m: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Lê Phạm Hoài Bảo',
    studentId: 'SE181860',
    role: 'Điều phối chung',
    chapterTitle: 'Bối cảnh, TW lần thứ 6–7',
    duration25m: '3:20',
    duration40m: '5:00',
  },
  {
    name: 'Đoàn Đình Huy',
    studentId: 'SE180414',
    role: 'Ghi điểm',
    chapterTitle: 'TW lần thứ 8, Việt Minh',
    duration25m: '3:20',
    duration40m: '5:00',
  },
  {
    name: 'Vũ Minh Quang',
    studentId: 'SE192755',
    role: 'Kiểm tra nguồn & máy chiếu',
    chapterTitle: 'Chuẩn bị lực lượng',
    duration25m: '3:20',
    duration40m: '5:00',
  },
  {
    name: 'Hoàng Quốc Thịnh',
    studentId: 'SE193834',
    role: 'Điều hành Hook',
    chapterTitle: 'Cao trào kháng Nhật',
    duration25m: '3:20',
    duration40m: '5:00',
  },
  {
    name: 'Phạm Văn Minh',
    studentId: 'SE183365',
    role: 'Điều hành Game cuối',
    chapterTitle: 'Tổng khởi nghĩa',
    duration25m: '3:20',
    duration40m: '5:00',
  },
  {
    name: 'Lê Hồng Minh',
    studentId: 'SE196496',
    role: 'Tổng kết',
    chapterTitle: 'Ý nghĩa, bài học, liên hệ',
    duration25m: '3:20',
    duration40m: '5:00',
  },
];

export const AI_USAGE_ENTRIES: AIUsageEntry[] = [
  {
    tool: 'ChatGPT',
    purpose: 'Gợi ý bố cục, lời dẫn và câu hỏi tương tác',
    output: 'Bản nháp dàn ý 6 chương, lời dẫn và câu hỏi để nhóm biên tập',
    verifier: 'Nhóm trình bày chịu trách nhiệm đối chiếu nội dung được sử dụng',
    source: 'Nguồn đối chiếu: Văn kiện Đảng (S01–S03, S09–S10, S13), Bảo tàng LSQG (S04–S08)',
    status: 'Bản nháp AI không phải nguồn lịch sử; không xác nhận mọi chi tiết đã được đối chiếu.',
  },
  {
    tool: 'Coding Agent (React + Motion)',
    purpose: 'Hỗ trợ triển khai timeline, giao diện trình chiếu và trò chơi',
    output: 'Mã nguồn React + TypeScript + Vite và các bài kiểm thử',
    verifier: 'Nhóm thực hiện chịu trách nhiệm chạy thử và duyệt bản trình chiếu',
    source: 'VNR_MASTER.md, S14 (Motion), S15 (Vite)',
    status: 'Có kiểm thử tự động; kết quả không thay thế buổi chạy thử trên máy chiếu.',
  },
];

export const AI_ETHICS_PRINCIPLES = [
  'Không trình bày ảnh do AI tạo hay chỉnh sửa như ảnh tư liệu gốc.',
  'Phân biệt ảnh tư liệu, ảnh di tích, ảnh hiện vật, tranh và lược đồ. Không suy ra ngày chụp từ ngày xảy ra sự kiện.',
  'Đường dẫn nguồn không đồng nghĩa với quyền tái sử dụng. Một số ảnh và minh họa chưa xác minh được tác giả hoặc giấy phép.',
  'Nhóm trình bày chịu trách nhiệm về nội dung cuối cùng, kiểm tra nguồn và sửa lỗi phát hiện được.',
];
