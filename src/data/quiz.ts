import type { Question } from '../types/presentation';

export interface CrosswordRow {
  id: string;
  number: number;
  word: string;
  displayAnswer: string;
  pivotIndex: number;
  clue: string;
  hint: string;
  explanation: string;
  sourceIds: string[];
}

export const CROSSWORD_VERTICAL = {
  keyword: 'ĐỘC LẬP',
  letters: ['D', 'O', 'C', 'L', 'A', 'P'],
  meaning:
    'Mục tiêu tối thượng xuyên suốt đường lối chuyển hướng 1939–1945 và thành quả vĩ đại của Cách mạng Tháng Tám 02/09/1945.',
};

export const CROSSWORD_ROWS: CrosswordRow[] = [
  {
    id: 'cw1',
    number: 1,
    word: 'BADINH',
    displayAnswer: 'BA ĐÌNH',
    pivotIndex: 2,
    clue: 'Quảng trường nơi Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập ngày 02/09/1945 (6 chữ cái).',
    hint: 'Gồm 2 tiếng, là một quảng trường lịch sử tại trung tâm Hà Nội (Chapter 5).',
    explanation:
      'Chiều 02/09/1945 tại Quảng trường Ba Đình (Hà Nội), Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa.',
    sourceIds: ['S08', 'S12'],
  },
  {
    id: 'cw2',
    number: 2,
    word: 'KHOTHOC',
    displayAnswer: 'KHO THÓC',
    pivotIndex: 2,
    clue: 'Trong phong trào cứu đói năm 1945, nhân dân phá nơi chứa lương thực nào để lấy thóc chia cho người đói?',
    hint: 'Nơi quân Nhật tích trữ lương thực, gắn với khẩu hiệu “Phá ... giải quyết nạn đói” (Chapter 4).',
    explanation:
      'Phong trào phá kho thóc Nhật giải quyết nạn đói 1944–1945 gắn nhu cầu sinh tồn của nhân dân với đấu tranh chính trị.',
    sourceIds: ['S05', 'S09'],
  },
  {
    id: 'cw3',
    number: 3,
    word: 'BACSON',
    displayAnswer: 'BẮC SƠN',
    pivotIndex: 2,
    clue: 'Cuộc khởi nghĩa ngày 27/09/1940 tạo cơ sở xây dựng Cứu quốc quân (6 chữ cái).',
    hint: 'Tên một huyện miền núi thuộc tỉnh Lạng Sơn, sau phát triển thành căn cứ địa (Chapter 3).',
    explanation:
      'Khởi nghĩa Bắc Sơn (27/09/1940) mở đầu xây dựng lực lượng vũ trang cách mạng và căn cứ Bắc Sơn–Võ Nhai.',
    sourceIds: ['S02', 'S04'],
  },
  {
    id: 'cw4',
    number: 4,
    word: 'QUANLENH',
    displayAnswer: 'QUÂN LỆNH',
    pivotIndex: 4,
    clue: 'Văn kiện số 1 ban hành đêm 13/08/1945 phát động Tổng khởi nghĩa toàn quốc (8 chữ cái).',
    hint: 'Văn bản mệnh lệnh quân sự của Ủy ban Khởi nghĩa toàn quốc (Chapter 5).',
    explanation:
      'Ủy ban Khởi nghĩa toàn quốc ban hành Quân lệnh số 1 ngày 13/08/1945, chuyển thời cơ lịch sử thành hành động thống nhất.',
    sourceIds: ['S08'],
  },
  {
    id: 'cw5',
    number: 5,
    word: 'TANTRAO',
    displayAnswer: 'TÂN TRÀO',
    pivotIndex: 5,
    clue: 'Nơi diễn ra Quốc dân Đại hội (16–17/08/1945) và là trung tâm Khu giải phóng (7 chữ cái).',
    hint: 'Địa danh nổi tiếng tại tỉnh Tuyên Quang, nơi có cây đa và mái đình lịch sử (Chapter 4 & 5).',
    explanation:
      'Đình Tân Trào (Tuyên Quang) là nơi họp Quốc dân Đại hội, thông qua 10 chính sách Việt Minh và bầu Ủy ban Dân tộc Giải phóng.',
    sourceIds: ['S08'],
  },
  {
    id: 'cw6',
    number: 6,
    word: 'NHATPHAP',
    displayAnswer: 'NHẬT PHÁP',
    pivotIndex: 4,
    clue: 'Hai thế lực được nhắc tới trong Chỉ thị “... bắn nhau và hành động của chúng ta” 12/03/1945 (8 chữ cái).',
    hint: 'Gắn với cuộc đảo chính đêm 09/03/1945 chấm dứt tình cảnh “một cổ hai tròng” (Chapter 4).',
    explanation:
      'Chỉ thị ngày 12/03/1945 xác định Nhật là kẻ thù cụ thể trước mắt và phát động cao trào kháng Nhật cứu nước.',
    sourceIds: ['S09'],
  },
];

export const QUIZ_QUESTIONS: Question[] = [
  {
    id: 'q1',
    number: 1,
    prompt: 'Hội nghị nào mở đầu quá trình chuyển hướng chỉ đạo chiến lược của Đảng giai đoạn 1939–1945?',
    options: ['TW lần thứ 8', 'TW lần thứ 6', 'TW lần thứ 7', 'Quốc dân Đại hội'],
    answerIndex: 1,
    explanation:
      'Hội nghị Trung ương lần thứ 6 (11/1939 tại Bà Điểm, Gia Định) mở đầu chuyển hướng, đặt nhiệm vụ giải phóng dân tộc lên trước.',
    sourceIds: ['S01'],
    inShortSet: true,
  },
  {
    id: 'q2',
    number: 2,
    prompt: 'Mặt trận Việt Minh ra đời vào ngày nào?',
    options: ['19/05/1941', '22/12/1944', '09/03/1945', '02/09/1945'],
    answerIndex: 0,
    explanation:
      'Hội nghị Trung ương lần thứ 8 quyết định thành lập Việt Nam Độc lập Đồng minh (Việt Minh) ngày 19/05/1941.',
    sourceIds: ['S04'],
    inShortSet: false,
  },
  {
    id: 'q3',
    number: 3,
    prompt: 'Vì sao Hội nghị Trung ương lần thứ 8 chủ trương tạm gác khẩu hiệu cách mạng ruộng đất triệt để?',
    options: [
      'Từ bỏ quyền lợi nông dân',
      'Không còn vấn đề ruộng đất',
      'Tập hợp rộng lực lượng cho mục tiêu độc lập dân tộc',
      'Tập trung phát triển công nghiệp',
    ],
    answerIndex: 2,
    explanation:
      'Điều chỉnh thứ tự ưu tiên nhằm xây dựng liên minh dân tộc rộng rãi nhất cho độc lập, vẫn giữ giảm tô, giảm tức.',
    sourceIds: ['S04', 'S05'],
    inShortSet: true,
  },
  {
    id: 'q4',
    number: 4,
    prompt: 'Đội Việt Nam Tuyên truyền Giải phóng quân khi mới thành lập có bao nhiêu chiến sĩ?',
    options: ['15', '50', '100', '34'],
    answerIndex: 3,
    explanation:
      'Thành lập ngày 22/12/1944 tại rừng Trần Hưng Đạo (Cao Bằng) với 34 chiến sĩ, tiền thân QĐND Việt Nam.',
    sourceIds: ['S06'],
    inShortSet: false,
  },
  {
    id: 'q5',
    number: 5,
    prompt: 'Sau khi Nhật đảo chính Pháp (09/03/1945), chủ trương của Đảng tại Chỉ thị 12/03 là gì?',
    options: [
      'Tổng khởi nghĩa ngay lập tức',
      'Phát động cao trào kháng Nhật, chuẩn bị tổng khởi nghĩa',
      'Ngừng mọi hoạt động đấu tranh',
      'Chỉ tập trung chống thực dân Pháp',
    ],
    answerIndex: 1,
    explanation:
      'Điều kiện tổng khởi nghĩa toàn quốc lúc này chưa chín muồi nên phát động cao trào kháng Nhật cứu nước làm tiền đề.',
    sourceIds: ['S09'],
    inShortSet: true,
  },
  {
    id: 'q6',
    number: 6,
    prompt: 'Hiện vật truyền đơn Việt Minh năm 1945 gắn với phong trào nào?',
    options: ['Đông Du', 'Duy Tân', 'Phá kho thóc cứu đói', 'Phong trào dân chủ 1936'],
    answerIndex: 2,
    explanation:
      'Phong trào phá kho thóc Nhật cứu đói gắn trực tiếp nhu cầu sinh tồn của nhân dân với đấu tranh chính trị.',
    sourceIds: ['S05'],
    inShortSet: false,
  },
  {
    id: 'q7',
    number: 7,
    prompt: 'Ngày Nhật hoàng công bố chấp nhận đầu hàng Đồng minh là ngày nào?',
    options: ['15/08/1945', '09/03/1945', '19/08/1945', '02/09/1945'],
    answerIndex: 0,
    explanation:
      '15/08/1945 Nhật công bố chấp nhận đầu hàng (khác với ngày ký văn kiện đầu hàng chính thức 02/09/1945).',
    sourceIds: ['S03', 'S11'],
    inShortSet: true,
  },
  {
    id: 'q8',
    number: 8,
    prompt: 'Quốc dân Đại hội (16–17/08/1945) diễn ra ở đâu?',
    options: ['Ba Đình', 'Bà Điểm', 'Huế', 'Tân Trào'],
    answerIndex: 3,
    explanation:
      'Đại hội diễn ra tại đình Tân Trào (Tuyên Quang), tán thành tổng khởi nghĩa và bầu Ủy ban Dân tộc Giải phóng.',
    sourceIds: ['S08'],
    inShortSet: false,
  },
  {
    id: 'q9',
    number: 9,
    prompt: 'Cách giải thích đầy đủ nhất cho thắng lợi của Cách mạng Tháng Tám năm 1945 là gì?',
    options: [
      'Chỉ nhờ Nhật đầu hàng Đồng minh',
      'Chỉ nhờ yếu tố quân sự',
      'Chỉ nhờ thắng lợi ở một địa phương',
      'Sự chuẩn bị chủ quan lâu dài kết hợp thời cơ khách quan thuận lợi',
    ],
    answerIndex: 3,
    explanation:
      'Nếu không có chuẩn bị đường lối, lực lượng và tổ chức từ trước thì thời cơ khách quan không thể tự biến thành thắng lợi.',
    sourceIds: ['S13'],
    inShortSet: true,
  },
  {
    id: 'q10',
    number: 10,
    prompt: 'Thứ tự giành chính quyền tại ba đô thị lớn trong Cách mạng Tháng Tám?',
    options: [
      'Hà Nội – Huế – Sài Gòn',
      'Huế – Hà Nội – Sài Gòn',
      'Sài Gòn – Huế – Hà Nội',
      'Hà Nội – Sài Gòn – Huế',
    ],
    answerIndex: 0,
    explanation:
      'Hà Nội (19/08) → Huế (23/08) → Sài Gòn (25/08/1945).',
    sourceIds: ['S07', 'S08'],
    inShortSet: false,
  },
];

export const TIE_BREAKER_SEQUENCE = [
  'Hội nghị Trung ương lần thứ 6 (11/1939)',
  'Hội nghị Trung ương lần thứ 8 (05/1941)',
  'Chỉ thị Nhật – Pháp bắn nhau (12/03/1945)',
  'Quân lệnh số 1 (13/08/1945)',
];
