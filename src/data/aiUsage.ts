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
    chapterTitle: 'Bối cảnh, TW VI–7',
    duration25m: '3:20',
    duration40m: '5:00',
  },
  {
    name: 'Đoàn Đình Huy',
    studentId: 'SE180414',
    role: 'Ghi điểm',
    chapterTitle: 'TW VIII, Việt Minh',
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
    purpose: 'Tổng hợp cấu trúc nội dung, phân chia nhiệm vụ, đề xuất kịch bản và câu hỏi game',
    output: 'Khung storyboard 6 chapter, script trình bày, ngân hàng 10 câu hỏi tương tác',
    verifier: 'Cả nhóm (Bảo, Huy, Quang, Thịnh, Văn Minh, Hồng Minh)',
    source: 'Văn kiện Đảng (S01–S03, S09–S10, S13), Bảo tàng LSQG (S04–S08)',
    status: 'Đã đối chiếu mốc sự kiện & sửa câu chữ',
  },
  {
    tool: 'Coding Agent (React + Motion)',
    purpose: 'Xây dựng ứng dụng web thuyết trình tĩnh, timeline SVG, chế độ nghiên cứu & game',
    output: 'Mã nguồn SPA React + TypeScript + Vite, kiểm thử đơn vị và bản build offline',
    verifier: 'Nhóm thực hiện & kiểm tra nguồn/ảnh trước buổi học',
    source: 'VNR_MASTER.md, S14 (Motion), S15 (Vite)',
    status: 'Đã kiểm thử build & giao diện',
  },
];

export const AI_ETHICS_PRINCIPLES = [
  'Không tạo ảnh tư liệu giả bằng AI; toàn bộ ảnh lịch sử dẫn nguồn gốc từ Bảo tàng Lịch sử quốc gia hoặc Wikimedia Commons.',
  'Sơ đồ minh họa tự thiết kế được gắn nhãn rõ ràng là sơ đồ học thuật, không đánh tráo thành tư liệu chụp năm 1945.',
  'Không phóng đại độ phân giải ảnh nhỏ bằng AI rồi gọi là bản gốc.',
  'Các thành viên chịu trách nhiệm đọc nguồn gốc, sửa lỗi, kiểm tra hình ảnh và luyện trình bày.',
];
