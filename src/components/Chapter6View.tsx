import { ArrowRight, ExternalLink } from 'lucide-react';
import { CHAPTERS_MAP } from '../data/chapters';
import { SOURCES_MAP } from '../data/sources';

const headings = ['Nguyên nhân và ý nghĩa', 'Bài học kinh nghiệm', 'Liên hệ thực tiễn'];
const chapter = CHAPTERS_MAP.c6;
const panel = 'rounded-xl border border-[#524838]/40 bg-[#F7F0DF] p-4 lg:p-5';

export function Chapter6View({ slide, onSelect }: { slide: number; onSelect: (slide: number) => void }) {
  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border-2 border-[#524838] bg-[#EFE5CF] text-[#1A1916] shadow-2xl">
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#524838] bg-[#1C1A16] px-4 py-2 text-[#F2E4C9]">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B779]/40 bg-[#D8B779]/10 px-3 py-0.5 text-xs font-semibold text-[#D8B779]">
          Phần 06 · {chapter.presenter}
        </span>
        <div
          role="group"
          aria-label="Chọn slide phần 6"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-[#524838] bg-[#24211C] p-1"
        >
          {headings.map((title, index) => (
            <button
              key={title}
              type="button"
              aria-pressed={slide === index}
              onClick={() => onSelect(index)}
              className={`rounded-md px-2.5 py-1 text-xs transition ${
                slide === index
                  ? 'bg-[#D8B779] font-bold text-[#171613] shadow'
                  : 'text-[#BFB299] hover:bg-[#171613] hover:text-[#F2E4C9]'
              }`}
            >
              {`0${index + 1} / 0${headings.length} ${title}`}
            </button>
          ))}
        </div>
      </header>
      <article className="doc-scrollbar flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-4 lg:gap-4 lg:p-6">
        <h2 className="font-serif-heading text-2xl font-bold lg:text-3xl">{headings[slide]}</h2>
        {slide === 0 && (
          <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[1.25fr_0.95fr]">
            <div className="flex flex-col justify-between gap-3">
              <div className="grid gap-3 md:grid-cols-2">
                <div className={panel}>
                  <h3 className="mb-1.5 text-base font-bold text-[#A83B32] sm:text-lg">Nhân tố chủ quan</h3>
                  <p className="text-sm leading-relaxed sm:text-base">
                    Đường lối phù hợp, sự tham gia của nhân dân, chuẩn bị lực lượng và chủ động nắm bắt thời cơ.
                  </p>
                </div>
                <div className={panel}>
                  <h3 className="mb-1.5 text-base font-bold text-[#A83B32] sm:text-lg">Điều kiện khách quan</h3>
                  <p className="text-sm leading-relaxed sm:text-base">
                    Phe phát xít thất bại, Nhật đầu hàng Đồng minh, bộ máy thống trị lâm vào khủng hoảng.
                  </p>
                </div>
              </div>
              <div className="rounded-xl border-l-4 border-[#A83B32] bg-[#E4D6B8] p-4 lg:p-5">
                <h3 className="mb-1.5 text-base font-bold sm:text-lg">Ý nghĩa lịch sử</h3>
                <p className="text-sm leading-relaxed sm:text-base">
                  Khai sinh nước Việt Nam Dân chủ Cộng hòa, chấm dứt chế độ quân chủ và mở ra thời kỳ độc lập. Sau ngày 2/9/1945, đất nước vẫn phải đối mặt với nhiều thách thức.
                </p>
              </div>
              <a className="w-fit text-sm font-semibold underline" href={SOURCES_MAP.S13.url} target="_blank" rel="noreferrer">
                Nguồn lịch sử · S13
              </a>
            </div>
            <figure className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#524838]/60 bg-[#171613]">
              <img
                src="/assets/history/declaration.jpg"
                alt="Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập ngày 02/09/1945 tại Quảng trường Ba Đình"
                className="min-h-40 w-full flex-1 object-cover object-center"
              />
              <figcaption className="shrink-0 border-t border-[#524838]/60 bg-[#24211C] px-3.5 py-2 text-xs leading-snug text-[#D8B779]">
                <strong className="text-[#F2E4C9]">Ảnh tư liệu 02/09/1945:</strong> Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình, Hà Nội.
              </figcaption>
            </figure>
          </div>
        )}
        {slide === 1 && (
          <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {chapter.lessons?.map((row, index) => (
              <li key={row.lesson} className={panel}>
                <span className="font-mono text-sm font-bold text-[#A83B32]">0{index + 1}</span>
                <h3 className="my-1 text-base font-bold sm:text-lg">{row.lesson}</h3>
                <p className="text-sm leading-relaxed sm:text-base">{row.studentAction}.</p>
              </li>
            ))}
          </ul>
        )}
        {slide === 2 && (
          <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[1.2fr_0.95fr]">
            <div className="flex flex-col justify-between gap-3">
              <div className="grid gap-3 md:grid-cols-2">
                <div className={panel}>
                  <h3 className="mb-1.5 text-base font-bold text-[#A83B32] sm:text-lg">Dẫn chứng · Bình dân học vụ số</h3>
                  <p className="text-sm leading-relaxed sm:text-base">
                    Kế hoạch năm 2025 đề xuất đưa kỹ năng số và sử dụng AI vào giáo dục, đồng thời khuyến khích sinh viên tình nguyện hỗ trợ người dân.
                  </p>
                  <a className="mt-2.5 inline-flex items-center gap-1 text-sm font-semibold underline" href={SOURCES_MAP.S19.url} target="_blank" rel="noreferrer">
                    Cổng Thông tin điện tử Chính phủ · S19 <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </div>
                <div className={panel}>
                  <h3 className="mb-1.5 text-base font-bold text-[#A83B32] sm:text-lg">Đề xuất của nhóm</h3>
                  <p className="text-sm leading-relaxed sm:text-base">
                    Chọn một kỹ năng số, luyện bằng một bài tập thực tế rồi hướng dẫn lại cho bạn học hoặc người thân. Khi dùng AI, đối chiếu kết quả với nguồn gốc.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl bg-[#24211C] p-4 text-sm text-[#F2E4C9] sm:text-base lg:p-5">
                <ArrowRight className="mt-0.5 shrink-0 text-[#D8B779]" aria-hidden="true" />
                <p>Trong sáu tháng tới, một kỹ năng nào bạn sẽ chủ động chuẩn bị?</p>
              </div>
            </div>
            <figure className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-[#524838]/60 bg-[#171613]">
              <img
                src="/assets/history/vn-students.jpg"
                alt="Sinh viên Việt Nam trong lễ tốt nghiệp, minh họa liên hệ thực tế"
                className="min-h-40 w-full flex-1 object-cover object-[center_28%]"
              />
              <figcaption className="shrink-0 border-t border-[#524838]/60 bg-[#24211C] px-3.5 py-2 text-xs leading-snug text-[#D8B779]">
                <strong className="text-[#F2E4C9]">Minh họa liên hệ hiện nay:</strong> Thế hệ sinh viên Việt Nam chủ động rèn năng lực nội sinh trước thời cơ mới (ảnh Wikimedia Commons).
              </figcaption>
            </figure>
          </div>
        )}
      </article>
    </section>
  );
}
