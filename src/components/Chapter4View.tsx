import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { IMAGES_MAP } from '../data/images';
import { ArchiveImage } from './ArchiveImage';

interface Chapter4ViewProps {
  slideIndex: number;
  onSelectSlide: (slide: number) => void;
}

const SLIDES = [
  { label: 'Bước ngoặt tháng 3', title: 'Đảo chính và Chỉ thị 12/3' },
  { label: 'Vì sao chưa tổng khởi nghĩa?', title: 'Vì sao chưa tổng khởi nghĩa?' },
  { label: 'Phát triển lực lượng', title: 'Lực lượng và căn cứ địa' },
];

function ArchiveFigure({ id, caption, className = '' }: { id: string; caption: string; className?: string }) {
  const picture = IMAGES_MAP[id];
  return (
    <figure className={`c4-archive ${className}`}>
      <div className="c4-archive-image"><ArchiveImage src={picture.src} alt={picture.alt} /></div>
      <figcaption><p>{caption}</p><a href={picture.sourceUrl} target="_blank" rel="noreferrer" className="underline">{picture.credit}</a></figcaption>
    </figure>
  );
}

export function Chapter4View({ slideIndex, onSelectSlide }: Chapter4ViewProps) {
  const reducedMotion = useReducedMotion();
  const slide = SLIDES[slideIndex] ?? SLIDES[0];

  return (
    <section
      className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border-2 border-[#524838] bg-[#24211C] shadow-2xl"
      aria-label="Phần thuyết trình Hoàng Quốc Thịnh"
    >
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#524838] bg-[#1C1A16] px-4 py-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B779]/40 bg-[#D8B779]/10 px-3 py-0.5 text-xs font-semibold text-[#D8B779]">
          Phần 04 · Hoàng Quốc Thịnh · SE193834
        </span>
        <div
          role="group"
          aria-label="Chọn slide phần 4"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-[#524838] bg-[#24211C] p-1"
        >
          {SLIDES.map((item, index) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={index === slideIndex}
              onClick={() => onSelectSlide(index)}
              className={`rounded-md px-2.5 py-1 text-xs transition ${
                index === slideIndex
                  ? 'bg-[#D8B779] font-bold text-[#171613] shadow'
                  : 'text-[#BFB299] hover:bg-[#171613] hover:text-[#F2E4C9]'
              }`}
            >
              {`0${index + 1} / 0${SLIDES.length} ${item.label}`}
            </button>
          ))}
        </div>
      </header>
      <AnimatePresence mode="wait">
        <motion.div
          key={slideIndex}
          initial={{ opacity: 0, x: reducedMotion ? 0 : 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: reducedMotion ? 0 : -12 }}
          transition={{ duration: reducedMotion ? 0.05 : 0.2 }}
          className="c4-slide"
        >
          <div className="c4-chapter-heading">
            {slideIndex === 0 ? (
              <>
                <h2 className="c4-part-title">Cao trào kháng Nhật cứu nước</h2>
                <h3>Bối cảnh đầu năm 1945</h3>
              </>
            ) : <h2>{slide.title}</h2>}
          </div>

          {slideIndex === 0 && (
            <div className="c4-body c4-opening">
              <div className="c4-opening-main">
                <div className="c4-story">
                  <section className="c4-context-panel">
                    <p className="c4-period">Giai đoạn: Tháng 3–8/1945</p>
                    <p>Từ năm 1940, Nhật và Pháp cùng tồn tại ở Đông Dương. Khi Nhật đứng trước nguy cơ thất bại trong chiến tranh thế giới, mâu thuẫn giữa hai bên ngày càng gay gắt.</p>
                  </section>
                  <h4 className="c4-events-title">Đảo chính và Chỉ thị 12/3</h4>
                  <div className="c4-event">
                    <span className="c4-date">09/03/1945</span>
                    <div><h4>Nhật đảo chính Pháp</h4><p>Lo ngại Pháp phối hợp với Đồng minh chống mình, Nhật loại bỏ bộ máy cai trị Pháp để trực tiếp kiểm soát Đông Dương, phục vụ chiến tranh.</p></div>
                  </div>
                  <div className="c4-event">
                    <span className="c4-date">12/03/1945</span>
                    <div><h4>Ban Thường vụ Trung ương ban hành Chỉ thị</h4><p className="c4-document-name">“Nhật – Pháp bắn nhau và hành động của chúng ta”</p></div>
                  </div>
                  <section className="c4-policy-section">
                    <h4>Chủ trương trọng tâm</h4>
                    <ul className="c4-policy-list">
                      <li>Xác định <strong>phát xít Nhật</strong> là kẻ thù cụ thể trước mắt.</li>
                      <li>Chuyển từ “đánh đuổi Nhật – Pháp” sang “đánh đuổi phát xít Nhật”.</li>
                      <li>Phát động <strong>cao trào kháng Nhật cứu nước</strong>, chuẩn bị tổng khởi nghĩa.</li>
                    </ul>
                  </section>
                </div>
                <ArchiveFigure id="c4-directive" caption="Sách in Chỉ thị ngày 12/3/1945" />
              </div>
            </div>
          )}

          {slideIndex === 1 && (
            <div className="c4-body c4-decision">
              <div className="c4-decision-copy">
                <p className="c4-thesis">Bộ máy cai trị Pháp sụp đổ, gây <strong>khủng hoảng chính trị</strong>, nhưng điều kiện tổng khởi nghĩa toàn quốc chưa chín muồi.</p>
                <div className="c4-reason-grid">
                  <section className="c4-reason-card"><h4>Nhật còn khả năng kiểm soát</h4><p>Bộ máy quân sự Nhật vẫn hoạt động sau đảo chính.</p></section>
                  <section className="c4-reason-card"><h4>Lực lượng chưa sẵn sàng trên cả nước</h4><p>Tương quan lực lượng ở mỗi địa phương khác nhau.</p></section>
                </div>
                <p className="c4-conclusion"><span className="c4-conclusion-label">Chủ trương</span><span>Phát động <strong>cao trào kháng Nhật cứu nước</strong>, khởi nghĩa từng phần ở nơi đủ điều kiện để tiến tới tổng khởi nghĩa.</span></p>
                <section className="c4-food"><h4>Phá kho thóc cứu đói</h4><p>Việt Minh vận động nhân dân lấy thóc cứu đói, gắn <strong>nhu cầu sinh tồn</strong> với đấu tranh kháng Nhật và mở rộng lực lượng quần chúng.</p></section>
              </div>
              <ArchiveFigure id="hunger-leaflet" caption="Truyền đơn Việt Minh kêu gọi chống thu thóc, phá kho thóc của Nhật, năm 1945" className="c4-leaflet" />
            </div>
          )}

          {slideIndex === 2 && (
            <div className="c4-body c4-development">
              <div className="c4-development-main">
                <div className="c4-timeline">
                  <div className="c4-timeline-event"><span className="c4-date">11/03/1945</span><div><h4>Khởi nghĩa Ba Tơ thắng lợi</h4><p>Nổ ra sau đảo chính, trước Chỉ thị 12/3. Từ thắng lợi này, Đội du kích Ba Tơ ra đời; ngày 14/3 làm lễ tuyên thệ.</p></div></div>
                  <div className="c4-timeline-event"><span className="c4-date">15–20/04</span><div><h4>Hội nghị quân sự cách mạng Bắc Kỳ</h4><p>Chủ trương thống nhất lực lượng vũ trang.</p></div></div>
                  <div className="c4-timeline-event"><span className="c4-date">15/05/1945</span><div><h4>Việt Nam Giải phóng quân ra đời</h4><p>Thực hiện nghị quyết hội nghị: hợp nhất Cứu quốc quân và Đội Việt Nam Tuyên truyền Giải phóng quân.</p></div></div>
                  <div className="c4-timeline-event"><span className="c4-date">04/06/1945</span><div><h4>Khu giải phóng Việt Bắc thành lập</h4><p><strong>Địa bàn chủ yếu:</strong> Cao Bằng, Bắc Kạn, Lạng Sơn, Hà Giang, Tuyên Quang, Thái Nguyên.</p><p>Tân Trào là trung tâm chỉ đạo và chuẩn bị cho chính quyền cách mạng.</p></div></div>
                </div>
                <div className="c4-map-column">
                  <ArchiveFigure id="vietbac-map" caption="Lược đồ Khu giải phóng Việt Bắc" />
                </div>
              </div>
              <p className="c4-conclusion"><span className="c4-conclusion-label">Ý nghĩa</span><span>Quần chúng được huy động, lực lượng vũ trang được thống nhất, căn cứ địa được củng cố: đó là <strong>thực lực để chớp thời cơ tháng Tám</strong>.</span></p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
