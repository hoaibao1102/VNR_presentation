import type { HistoricalImage } from '../types/presentation';

const HANDOUT_SOURCE = 'https://docs.google.com/document/d/15RQFiSRvN0Z7oCFTTSj5FEw4S-WZeoH0dz_4BjsbG6c/edit?usp=sharing';
const GIAI_PHONG_QUAN_PHOTO_SOURCE =
  'https://nongnghiepmoitruong.vn/di-tim-lai-lich-tam-anh-le-xuat-phat-cua-viet-nam-giai-phong-quan-d255426.html';
const GIAI_PHONG_QUAN_PHOTO_CAPTION =
  'Lễ xuất phát của Việt Nam Giải phóng quân tại Tân Trào ngày 16/8/1945; không phải ảnh lễ thành lập Đội Việt Nam Tuyên truyền Giải phóng quân ngày 22/12/1944.';

export const HISTORICAL_IMAGES: HistoricalImage[] = [
  {
    id: 'c4-directive',
    src: '/assets/history/c4-directive.jpg',
    sourceUrl: 'https://baotanglichsu.vn/vi/Articles/1002/73335/suu-tap-hien-vat-ve-cach-mang-thang-tam-nam-1945-tai-bao-tang-lich-su-quoc-gia.html',
    caption: 'Sách in Chỉ thị “Nhật – Pháp bắn nhau và hành động của chúng ta”, ngày 12/3/1945.',
    alt: 'Hiện vật sách in Chỉ thị ngày 12/3/1945 do Bảo tàng Lịch sử quốc gia giới thiệu',
    kind: 'artifact',
    rights: 'review-required',
    credit: 'Bảo tàng Lịch sử quốc gia (S05)',
  },
  {
    id: 'c2-viet-nam-doc-lap-101',
    src: '/assets/history/c2-viet-nam-doc-lap-101.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Newspaper_Vi%E1%BB%87t_Nam_%C4%90%E1%BB%99c_l%E1%BA%ADp_no.101_(1941-08-01).jpg',
    caption: 'Một trang báo Việt Nam Độc lập, số 101 ra ngày 1/8/1941.',
    alt: 'Trang báo Việt Nam Độc lập số 101 ngày 1/8/1941',
    kind: 'artifact',
    rights: 'verified',
    credit: 'Ảnh: Bảo tàng Lịch sử quốc gia, qua Thư viện Nguyễn Văn Hưởng · Commons ghi phạm vi công cộng tại Việt Nam và Hoa Kỳ',
  },
  {
    id: 'c2-hanoi-1945-08-19',
    src: '/assets/history/c2-hanoi-1945-08-19.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:C%C3%A1ch_m%E1%BA%A1ng_th%C3%A1ng_8_b.jpg',
    caption: 'Người dân trước Bắc Bộ phủ trong cuộc Tổng khởi nghĩa tại Hà Nội, ngày 19/8/1945.',
    alt: 'Người dân trước Bắc Bộ phủ tại Hà Nội ngày 19/8/1945',
    kind: 'archive',
    rights: 'verified',
    credit: 'Vũ Năng An · Commons ghi phạm vi công cộng tại Việt Nam và Hoa Kỳ',
  },
  {
    id: 'tw8-site',
    src: '/assets/history/tw8-site.jpg',
    sourceUrl:
      'https://baotanglichsu.vn/VI/Articles/3097/16382/19-5-1941-thanh-lap-mat-tran-viet-minh.html',
    caption: 'Lán Khuổi Nậm, nơi họp Hội nghị Trung ương lần thứ 8 (không khẳng định ngày chụp).',
    alt: 'Lán Khuổi Nậm tại Pác Bó, Cao Bằng',
    kind: 'site',
    rights: 'review-required',
    credit: 'Bảo tàng Lịch sử quốc gia (S04)',
  },
  {
    id: 'tw8-resolution',
    src: '/assets/history/tw8-resolution.jpg',
    sourceUrl:
      'https://baotanglichsu.vn/vi/Articles/1002/73335/suu-tap-hien-vat-ve-cach-mang-thang-tam-nam-1945-tai-bao-tang-lich-su-quoc-gia.html',
    caption: 'Hiện vật Nghị quyết Hội nghị Trung ương lần thứ 8 năm 1941.',
    alt: 'Hiện vật văn kiện Nghị quyết Hội nghị Trung ương lần thứ 8 năm 1941',
    kind: 'artifact',
    rights: 'review-required',
    credit: 'Bảo tàng Lịch sử quốc gia (S05)',
  },
  {
    id: 'cuuquoc',
    src: '/assets/history/cuuquoc.jpg',
    sourceUrl:
      'https://baotanglichsu.vn/VI/Articles/3097/16382/19-5-1941-thanh-lap-mat-tran-viet-minh.html',
    caption: 'Hiện vật báo Cứu quốc, cơ quan tuyên truyền của Việt Minh. Báo ra số đầu ngày 25/01/1942 (S20).',
    alt: 'Hiện vật báo Cứu quốc',
    kind: 'artifact',
    rights: 'review-required',
    credit: 'Bảo tàng Lịch sử quốc gia (S04)',
  },
  {
    id: 'hunger-leaflet',
    src: '/assets/history/hunger-leaflet.jpg',
    sourceUrl:
      'https://baotanglichsu.vn/vi/Articles/1002/73335/suu-tap-hien-vat-ve-cach-mang-thang-tam-nam-1945-tai-bao-tang-lich-su-quoc-gia.html',
    caption: 'Truyền đơn Việt Minh kêu gọi chống thu thóc, phá kho thóc cứu đói năm 1945.',
    alt: 'Truyền đơn Việt Minh kêu gọi phá kho thóc cứu đói năm 1945',
    kind: 'artifact',
    rights: 'review-required',
    credit: 'Bảo tàng Lịch sử quốc gia (S05)',
  },
  {
    id: 'bato-august',
    src: '/assets/history/bato-august.jpg',
    sourceUrl:
      'https://baotanglichsu.vn/vi/Articles/2001/68189/cach-mang-thang-tam-nam-1945-qua-tu-lieu-anh-luu-giu-tai-bao-tang-lich-su-quoc-gia.html',
    caption:
      'Đội du kích Ba Tơ tiến về thị xã Quảng Ngãi tháng 8/1945 (ảnh tư liệu tháng 8, không phải ảnh ngày 11/3).',
    alt: 'Đội du kích Ba Tơ tiến về thị xã Quảng Ngãi tháng 8/1945',
    kind: 'archive',
    rights: 'review-required',
    credit: 'Bảo tàng Lịch sử quốc gia (S07)',
  },
  {
    id: 'vietbac-map',
    src: '/assets/history/vietbac-map.jpg',
    sourceUrl:
      'https://baotanglichsu.vn/VI/Articles/3096/19334/tan-trao-thu-djo-khu-giai-phong.html',
    caption:
      'Lược đồ Khu giải phóng Việt Bắc (lược đồ minh họa lịch sử, không phải bản đồ địa giới hiện hành).',
    alt: 'Lược đồ Khu giải phóng Việt Bắc 04/06/1945',
    kind: 'diagram',
    rights: 'review-required',
    credit: 'Bảo tàng Lịch sử quốc gia (S08)',
  },
  {
    id: 'order-one',
    src: '/assets/history/order-one.jpg',
    sourceUrl:
      'https://baotanglichsu.vn/VI/Articles/3096/19334/tan-trao-thu-djo-khu-giai-phong.html',
    caption: 'Hiện vật Quân lệnh số 1 ngày 13/08/1945 của Ủy ban Khởi nghĩa toàn quốc.',
    alt: 'Hiện vật Quân lệnh số 1 ngày 13/08/1945',
    kind: 'artifact',
    rights: 'review-required',
    credit: 'Bảo tàng Lịch sử quốc gia (S08)',
  },
  {
    id: 'order-one-scan',
    src: '/assets/history/order-one-scan.jpg',
    sourceUrl:
      'https://baotanglichsu.vn/vi/Articles/2002/68253/tong-khoi-nghia-cach-mang-thang-tam-nam-1945.html',
    caption: 'Quân lệnh số 1 của Ủy ban Khởi nghĩa toàn quốc, ngày 13/08/1945.',
    alt: 'Bản chụp Quân lệnh số 1 ngày 13/08/1945',
    kind: 'artifact',
    rights: 'review-required',
    credit: 'Bảo tàng Lịch sử quốc gia (S17)',
  },
  {
    id: 'phu-kham-sai',
    src: '/assets/history/phu-kham-sai.webp',
    sourceUrl:
      'https://baotanglichsu.vn/vi/Articles/2002/68253/tong-khoi-nghia-cach-mang-thang-tam-nam-1945.html',
    caption: 'Nhân dân Hà Nội tiếp quản Phủ Khâm sai ngày 19/08/1945.',
    alt: 'Quần chúng trước Phủ Khâm sai ở Hà Nội ngày 19/08/1945',
    kind: 'archive',
    rights: 'review-required',
    credit: 'Bảo tàng Lịch sử quốc gia (S17)',
  },
  {
    id: 'tantrao-site',
    src: '/assets/history/tantrao-site.jpg',
    sourceUrl:
      'https://baotanglichsu.vn/VI/Articles/3096/19334/tan-trao-thu-djo-khu-giai-phong.html',
    caption:
      'Đình Tân Trào, địa điểm Quốc dân Đại hội 16–17/08/1945 (ảnh di tích, không phải ảnh đại hội năm 1945).',
    alt: 'Di tích Đình Tân Trào, Tuyên Quang',
    kind: 'site',
    rights: 'review-required',
    credit: 'Bảo tàng Lịch sử quốc gia (S08)',
  },
  {
    id: 'august-crowd',
    src: '/assets/history/august-crowd.jpg',
    sourceUrl:
      'https://baotanglichsu.vn/VI/Articles/3097/16382/19-5-1941-thanh-lap-mat-tran-viet-minh.html',
    caption:
      'Nhân dân tham gia phong trào giành chính quyền tháng 8/1945 (không gán ngày cụ thể nếu chưa có chú thích xác nhận).',
    alt: 'Nhân dân tham gia giành chính quyền tháng 8/1945',
    kind: 'archive',
    rights: 'review-required',
    credit: 'Bảo tàng Lịch sử quốc gia (S04)',
  },
  {
    id: 'ww2-1939',
    src: '/assets/history/ww2-1939.jpg',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Schleswig_Holstein_firing_Westerplatte_September_1939.jpg',
    caption:
      'Thiết giáp hạm Đức Schleswig-Holstein nã pháo vào Westerplatte (Ba Lan) sáng 01/09/1939 — mở màn Chiến tranh thế giới thứ hai.',
    alt: 'Thiết giáp hạm Schleswig-Holstein nã pháo vào Westerplatte tháng 9/1939',
    kind: 'archive',
    rights: 'verified',
    credit: 'Không rõ tác giả · Apoloniusz Zawilski, Bitwy Polskiego Września · Commons ghi phạm vi công cộng tại Ba Lan và Hoa Kỳ',
  },
  {
    id: 'france-1940',
    src: '/assets/history/france-1940.jpg',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_101I-126-0350-26A,_Paris,_Einmarsch,_Parade_deutscher_Truppen.jpg',
    caption:
      'Quân đội phát xít Đức tiến vào Paris tháng 6/1940 sau khi Pháp thất bại, làm suy yếu nghiêm trọng bộ máy thực dân tại Đông Dương.',
    alt: 'Quân đội Đức tiến vào Paris tháng 6/1940 gần Khải Hoàn Môn',
    kind: 'archive',
    rights: 'verified',
    credit: 'Bundesarchiv, Bild 101I-126-0350-26A / Fremke, Heinz / CC BY-SA 3.0 DE · Bản Commons đã cắt và chỉnh tông, tương phản',
  },
  {
    id: 'nguyen-van-cu',
    src: '/assets/history/nguyen-van-cu.jpg',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Nguy%E1%BB%85n_V%C4%83n_C%E1%BB%AB.jpg',
    caption:
      'Chân dung Tổng Bí thư Nguyễn Văn Cừ (1912–1941), người chủ trì Hội nghị Trung ương lần thứ 6 (6–9/11/1939) tại Bà Điểm. Nguồn không xác nhận ngày chụp cụ thể.',
    alt: 'Chân dung Tổng Bí thư Nguyễn Văn Cừ',
    kind: 'archive',
    rights: 'verified',
    credit: 'Không rõ tác giả · Tư liệu Bảo tàng Lịch sử quốc gia · Commons ghi phạm vi công cộng tại Việt Nam và Hoa Kỳ',
  },
  {
    id: 'ww2-context',
    src: '/assets/history/ww2-context.jpg',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:IJA_5th_Division,_invasion_of_French_Indochina.jpg',
    caption:
      'Quân đội Nhật Bản (Sư đoàn 5) tiến vào Đồng Đăng, Đông Dương tháng 9/1940 — bối cảnh “một cổ hai tròng” Pháp–Nhật.',
    alt: 'Quân đội Nhật Bản tiến vào Đồng Đăng, Đông Dương tháng 9/1940',
    kind: 'archive',
    rights: 'verified',
    credit: 'Lục quân Đế quốc Nhật Bản (theo Commons) · Commons ghi phạm vi công cộng tại Nhật Bản và Hoa Kỳ',
  },
  {
    id: 'army-1944',
    src: '/assets/history/army-1944.jpg',
    sourceUrl: GIAI_PHONG_QUAN_PHOTO_SOURCE,
    caption: GIAI_PHONG_QUAN_PHOTO_CAPTION,
    alt: 'Võ Nguyên Giáp cùng Việt Nam Giải phóng quân tại lễ xuất phát ở Tân Trào',
    kind: 'archive',
    rights: 'review-required',
    credit: 'Hoàng Văn Đức (theo bài khảo cứu của Khải Mông) · Quyền tái sử dụng chưa xác minh',
  },
  {
    id: 'bacson-1940',
    src: '/assets/history/bacson-1940.png',
    sourceUrl: HANDOUT_SOURCE,
    caption:
      'Lược đồ minh họa Khởi nghĩa Bắc Sơn (27/9/1940), không phải ảnh chụp hay bản đồ địa giới hiện hành.',
    alt: 'Lược đồ Khởi nghĩa Bắc Sơn, có chú giải và các địa danh như Mỏ Nhài và Khuổi Nọi',
    kind: 'diagram',
    rights: 'review-required',
    credit: 'Bản trong Doc 01 · Chưa xác minh tác giả, bản gốc và quyền tái sử dụng',
  },
  {
    id: 'namky-1940',
    src: '/assets/history/namky-1940.png',
    sourceUrl: HANDOUT_SOURCE,
    caption:
      'Tranh minh họa Khởi nghĩa Nam Kỳ (23/11/1940), không phải ảnh chụp tại cuộc khởi nghĩa.',
    alt: 'Tranh đen trắng minh họa người tham gia Khởi nghĩa Nam Kỳ cùng những lá cờ',
    kind: 'illustration',
    rights: 'review-required',
    credit: 'Bản trong Doc 01 · Chưa xác minh họa sĩ, bản gốc và quyền tái sử dụng',
  },
  {
    id: 'doluong-1941',
    src: '/assets/history/doluong-1941.png',
    sourceUrl: HANDOUT_SOURCE,
    caption:
      'Ảnh dùng để minh họa Binh biến Đô Lương (13/1/1941); chưa xác minh danh tính người trong ảnh hoặc ngày chụp.',
    alt: 'Ảnh đen trắng một nhóm người mặc quân phục, dùng minh họa Binh biến Đô Lương',
    kind: 'archive',
    rights: 'review-required',
    credit: 'Bản trong Doc 01 · Chưa xác minh nguồn ảnh gốc và quyền tái sử dụng',
  },
  {
    id: 'vnttgpq-doc1',
    src: '/assets/history/vnttgpq-doc1.png',
    sourceUrl: GIAI_PHONG_QUAN_PHOTO_SOURCE,
    caption: GIAI_PHONG_QUAN_PHOTO_CAPTION,
    alt: 'Việt Nam Giải phóng quân tại lễ xuất phát ở Tân Trào, ngày 16/8/1945',
    kind: 'archive',
    rights: 'review-required',
    credit: 'Hoàng Văn Đức (theo bài khảo cứu của Khải Mông) · Bản cắt trong Doc 01; quyền tái sử dụng chưa xác minh',
  },
  {
    id: 'declaration',
    src: '/assets/history/declaration.jpg',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Pr%C3%A9sident_Ho-chi-Minh_lit_la_Proclamation-d%27ind%C3%A9pendance_sur_la_place_Ba-dinh_le_2nd_Sep_1945.jpg',
    caption:
      'Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình, Hà Nội ngày 02/09/1945.',
    alt: 'Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập ngày 02/09/1945 tại Ba Đình',
    kind: 'archive',
    rights: 'review-required',
    credit: 'Commons ghi tác giả là Mặt trận Việt Minh, nguồn © VARCHIV; chưa xác minh quyền của người tải tệp',
  },
  {
    id: 'vn-students',
    src: '/assets/history/vn-students.jpg',
    sourceUrl: 'https://commons.wikimedia.org/wiki/Category:Students_in_Vietnam',
    caption: 'Thế hệ sinh viên Việt Nam chủ động rèn năng lực nội sinh trước thời cơ mới.',
    alt: 'Sinh viên Việt Nam trong lễ tốt nghiệp, minh họa liên hệ thực tế',
    kind: 'illustration',
    rights: 'verified',
    credit: 'Wikimedia Commons',
  },
];

export const IMAGES_MAP: Record<string, HistoricalImage> = Object.fromEntries(
  HISTORICAL_IMAGES.map((img) => [img.id, img])
);
