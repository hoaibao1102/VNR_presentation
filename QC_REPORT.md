# Final QC — VNR202 Presentation

Phạm vi: nhánh `master`, gốc `b818060`, kiểm tra bản build cục bộ từ Cover đến End. Giữ nguyên Design System, giao diện điều hướng và hai chế độ Chiếu/Nghiên cứu. Không triển khai bản public trong lượt QC này.

## Lỗi và chỉnh sửa

- **P1 · C1 — Nhầm nguyên nhân với diễn biến đến sau.** Tách bối cảnh dẫn tới TW VI (11/1939) khỏi việc Nhật tiến vào Đông Dương (9/1940); phân biệt yêu sách dân sinh, dân chủ trước mắt với mục tiêu chiến lược độc lập dân tộc. Sửa lời dẫn và diễn giải để không mô tả chuyển hướng như một lần thay mục tiêu chiến lược.
- **P1 · C2–C3 — Thiếu phương thức và sai quan hệ giữa hai lực lượng.** Bổ sung “khởi nghĩa từng phần tiến lên tổng khởi nghĩa” vào C2. C3 nêu rõ hai nhánh Cứu quốc quân và Đội Việt Nam Tuyên truyền Giải phóng quân hợp nhất ngày 15/5/1945; quá trình chuẩn bị **tạo nền tảng quan trọng**, không “hoàn tất” thực lực. Đồng bộ giờ C2 và kịch bản Research C3 với 3:20 / 5:00.
- **P2 · C3 — Ngày ra số đầu báo Cứu quốc chưa thống nhất.** Đối chiếu Bảo tàng Lịch sử quốc gia (S20), đồng bộ về **25/01/1942** trên timeline, chú thích và kịch bản; không gán hiện vật trong ảnh là số đầu.
- **P1 · C4–C5 — Chuỗi nguyên nhân và các mốc dễ bị gộp.** C4 làm rõ đảo chính → khủng hoảng → Chỉ thị và cao trào → xây dựng lực lượng, đồng thời ghi Ba Tơ xảy ra trước Chỉ thị 12/3. C5 phân biệt Nhật công bố đầu hàng (15/8) và ký văn kiện đầu hàng (2/9); đặt Quân lệnh đêm 13/8 trước Hội nghị 14–15/8, phân biệt Đại hội 16–17/8, công bố thành phần Chính phủ 28/8 và lễ thoái vị 30/8. Màn 2/9 giữ deep link cũ. Các cách ghi khác nhau giữa nguồn được ghi trong `VNR_MASTER.md`.
- **P1 · Điều hướng — Timeline có thể mở sai slide hoặc mất mốc sau Back.** Đưa mốc đang chọn vào URL khi không phải mặc định, khôi phục từ lịch sử trình duyệt và ánh xạ mốc đúng nơi có nội dung. Ví dụ: 1944 mở C3/3, Chỉ thị mở C4/1, 08/1945 mở màn Thời cơ của C5.
- **P1 · Chú thích ảnh và AI Usage — Một số tuyên bố vượt quá bằng chứng.** Ghi rõ ảnh lễ xuất phát Tân Trào 16/8/1945 không phải lễ thành lập Đội 22/12/1944; phân biệt lược đồ Bắc Sơn, tranh Nam Kỳ và ảnh Đô Lương chưa xác minh. Thay xác nhận chung bằng nguồn, trạng thái quyền, và phạm vi kiểm chứng thực tế. Xem [IMAGE_PROVENANCE.md](IMAGE_PROVENANCE.md).
- **P2 · C6 và kịch bản.** Tách thành ba slide: nguyên nhân và ý nghĩa; bài học; liên hệ. Dẫn [kế hoạch Bình dân học vụ số](https://xaydungchinhsach.chinhphu.vn/binh-dan-hoc-vu-so-giao-duc-ky-nang-so-cho-hssv-pho-cap-ky-nang-so-cho-nguoi-lao-dong-nguoi-dan-119250501085012695.htm) (S19) và phân biệt với đề xuất của nhóm. Kịch bản có cue và khung thời gian cho 25/40 phút, chưa tuyên bố đã diễn tập có bấm giờ.
- **P2 · Modal, ảnh và game.** Modal ảnh dùng lớp trên cùng của trình duyệt, đóng bằng Escape, trả focus về nút mở và chặn phím chuyển màn khi đang mở. Thêm dự phòng ảnh lỗi, preload ảnh cục bộ của chapter hiện tại và chapter kế tiếp. Câu `KHO THÓC` hỏi trực tiếp nơi chứa thóc; Hook dùng 3 câu ở bản 25 phút và 10 câu ở bản 40 phút. Game kiểm tra dữ liệu cũ/hỏng, vẫn chơi khi storage bị chặn, có xác nhận reset.

## File thay đổi

- Nội dung và nguồn: `src/data/{chapters,chapter2,events,sources,images,aiUsage,quiz}.ts`, `src/types/presentation.ts`, `VNR_MASTER.md`, `SCRIPT_THUYET_TRINH.md`, `IMAGE_PROVENANCE.md`.
- Chapter và minh họa: `src/components/{Chapter1View,Chapter3View,Chapter4View,Chapter5View,Chapter6View,ChapterView,HistoricalDiagrams,AIUsageScene}.tsx`.
- Điều hướng, modal, ảnh và game: `src/app/App.tsx`, `src/hooks/usePresentation.ts`, `src/components/{PresentationShell,TimelineOverview,PhotoViewer,ArchiveImage,ModalLayer,HookVote,QuizGame,RebusIllustration}.tsx`.
- Kiểm thử: `src/test/{app,chapter1,chapter2,chapter3,final-qc,game-qc}.test.tsx`, `src/test/setup.ts`, `vite.config.ts`, `scripts/qc-smoke.cjs`.

## Kết quả kiểm thử

- `npm run build`: **PASS**, TypeScript và Vite tạo được `dist/`. Vite cảnh báo chunk JS chính khoảng 621 kB sau minify, khoảng 178 kB gzip.
- `npm test`: **PASS, 44/44 ca ở 6 tệp**. Bao gồm C4–C6, ánh xạ URL, trả focus modal, preload và fallback ảnh, cả hai chế độ Hook, timer, dữ liệu localStorage hỏng/bị chặn và reset có xác nhận.
- `node scripts/qc-smoke.cjs`: **PASS** trên bản production bằng Chrome. Ở mỗi kích thước **1920×1080**, **1366×768**, **390×844 giả lập mobile**, mở đúng **29/29 màn hình** và đi qua **28/28 bước chuyển** từ Cover → Hook → Timeline → C1–C6 → Game → AI Usage → End. Các phép đo DOM không phát hiện clipping, tràn ngang tài liệu hoặc ảnh lỗi trong luồng này; mobile cuộn dọc theo nội dung.
- E2E còn kiểm tra mở trực tiếp URL sự kiện và URL cũ, lịch sử Back/Forward, phím mũi tên, nút Next, fullscreen của Chrome, tab kịch bản trong Research Mode, hộp thoại ảnh với Escape/trả focus và mở/hủy hộp thoại reset. Lượt đầu chưa qua nút 02/09 vì script dò theo chuỗi nhãn; lượt cuối dùng nút thật theo vị trí trong thanh điều hướng C5 và không cần nhảy URL để hoàn thành luồng.
- `git diff --check`: **PASS**. Một số cảnh báo chuyển LF sang CRLF trên Windows, không có lỗi khoảng trắng.

## Còn lại trước khi trình chiếu

- **P1 trước khi phát hành công khai:** Một số ảnh bảo tàng, bản trong Doc 01 và ảnh minh họa Hook chưa rõ quyền tái sử dụng. Ghi nguồn không thay thế giấy phép; phần chưa xác minh không được đánh dấu đã xác minh.
- **P2:** C5 đã đối chiếu bản sao ấn bản giáo trình hệ không chuyên năm 2021, ISBN `9786045765906`, phần liên quan ở S16, với S08/S11/S17/S18. Chưa có bản giáo trình cụ thể của lớp để xác nhận trường hợp khác ấn bản.
- **P2:** Chưa chạy thử trên máy chiếu thật, trình duyệt của lớp hoặc điện thoại thật. Nên chạy thử bấm giờ, độ tương phản tại phòng học và chuẩn bị bản build cục bộ để không phụ thuộc kết nối khi chiếu. Liên kết nguồn bên ngoài vẫn cần mạng.
- **P3:** Cảnh báo chunk lớn chưa được xử lý; không đổi chiến lược đóng gói trong lượt ổn định trước thuyết trình.
