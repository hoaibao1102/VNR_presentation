import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { C5_STEP } from '../data/chapters';
import { EVENTS_MAP } from '../data/events';
import { PhotoViewer } from './PhotoViewer';

interface Chapter5ViewProps {
  step: number;
  onSelectStep: (step: number) => void;
}

const SLIDE_LINKS = [
  { step: C5_STEP.overview, title: 'Tổng quan' },
  { step: C5_STEP.opportunity, title: 'Thời cơ' },
  { step: C5_STEP.tanTrao, title: 'Tân Trào' },
  { step: C5_STEP.uprising, title: 'Giành chính quyền' },
];

export function Chapter5View({ step, onSelectStep }: Chapter5ViewProps) {
  const reducedMotion = useReducedMotion();
  const slide = Math.min(step, C5_STEP.uprising);
  const isIndependence = step === C5_STEP.independence;

  return (
    <section aria-label="Tổng khởi nghĩa Tháng Tám" className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border-2 border-[#524838] bg-[#24211C] shadow-2xl">
      <nav aria-label="Chọn slide trong Chapter 5" className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#524838] bg-[#1C1A16] px-3 py-2.5 sm:px-5">
        <div className="flex flex-wrap gap-1 rounded-lg border border-[#524838] bg-[#24211C] p-1">
          {SLIDE_LINKS.map(({ title, step: targetStep }) => (
            <button
              key={title}
              type="button"
              onClick={() => onSelectStep(targetStep)}
              aria-current={targetStep === slide ? 'step' : undefined}
              className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] sm:px-3 sm:text-sm ${
                targetStep === slide
                  ? 'bg-[#D8B779] font-semibold text-[#171613]'
                  : 'text-[#BFB299] hover:bg-[#171613] hover:text-[#F2E4C9]'
              }`}
            >
              {targetStep > C5_STEP.overview && <span className="font-mono">0{targetStep}</span>}
              {title}
            </button>
          ))}
        </div>
        {slide === C5_STEP.uprising && (
          <button
            type="button"
            onClick={() => onSelectStep(isIndependence ? C5_STEP.uprising : C5_STEP.independence)}
            className="flex items-center gap-2 rounded-md border border-[#D8B779]/45 px-3 py-2 text-xs font-semibold text-[#D8B779] hover:bg-[#D8B779] hover:text-[#171613]"
          >
            {isIndependence ? 'Về diễn biến tháng Tám' : '02/09 · Tuyên ngôn Độc lập'}
            {!isIndependence && <ArrowRight aria-hidden="true" className="size-4" />}
          </button>
        )}
      </nav>

      <div className="doc-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.05 : 0.16 }}
            className="flex flex-1 flex-col"
          >
            {step === C5_STEP.opportunity && <OpportunitySlide />}
            {step === C5_STEP.tanTrao && <TanTraoSlide />}
            {step === C5_STEP.uprising && <UprisingSlide />}
            {isIndependence && <IndependenceSlide />}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function OpportunitySlide() {
  return (
    <article className="doc-vignette flex flex-1 flex-col justify-center gap-7 bg-[#24211C] p-5 text-[#F2E4C9] sm:p-8 lg:gap-8 lg:px-13 lg:py-9">
      <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div>
          <h2 className="max-w-3xl text-4xl leading-[1.12] font-bold sm:text-5xl lg:text-7xl">
            Thời cơ <span className="block text-[#D8B779]">ngàn năm có một</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E6D8BC] sm:text-xl lg:text-2xl">
            Vì sao phải giành chính quyền ngay trong tháng Tám?
          </p>
        </div>
        <div className="rounded-xl border border-[#D8B779]/35 border-l-4 border-l-[#A83B32] bg-[#171613] px-6 py-5 sm:px-8 lg:px-9">
          <time dateTime="1945-08-15" className="font-serif-heading text-6xl leading-none font-bold tabular-nums text-[#D8B779] lg:text-8xl">15.08</time>
          <p className="mt-3 max-w-xl text-base font-semibold sm:text-xl lg:text-2xl">Nhật hoàng công bố chấp nhận đầu hàng Đồng minh</p>
        </div>
      </div>

      <figure className="rounded-xl border border-[#524838] bg-[#171613]/65 p-4 sm:px-7 sm:py-5">
        <figcaption className="text-center text-sm font-semibold text-[#D8B779] sm:text-base">Khoảng thời cơ</figcaption>
        <div aria-hidden="true" className="relative mx-1 my-3 h-px bg-[#D8B779]/65 before:absolute before:-top-1 before:-left-1 before:size-2 before:rounded-full before:bg-[#D8B779] after:absolute after:-top-1 after:-right-1 after:h-2 after:w-0.5 after:bg-[#D8B779]" />
        <div className="flex justify-between gap-4 text-sm font-medium sm:text-lg">
          <span>Nhật chấp nhận đầu hàng</span>
          <span className="text-right">Quân Đồng minh vào Đông Dương giải giáp</span>
        </div>
      </figure>

      <dl className="grid gap-4 sm:grid-cols-2 lg:gap-7">
        <div className="border-t border-[#524838] pt-3">
          <dt className="font-semibold text-[#D8B779] sm:text-lg">Điều kiện khách quan</dt>
          <dd className="mt-1 text-sm leading-relaxed text-[#E6D8BC] sm:text-lg">Chính quyền Trần Trọng Kim mất chỗ dựa.</dd>
        </div>
        <div className="border-t border-[#524838] pt-3">
          <dt className="font-semibold text-[#D8B779] sm:text-lg">Sự chuẩn bị trong nước</dt>
          <dd className="mt-1 text-sm leading-relaxed text-[#E6D8BC] sm:text-lg">Việt Minh đã xây dựng cơ sở quần chúng và lực lượng cách mạng.</dd>
        </div>
      </dl>
    </article>
  );
}

const TAN_TRAO_DECISIONS = [
  {
    date: '13/8',
    title: 'Quân lệnh số 1',
    body: 'Ủy ban Khởi nghĩa toàn quốc phát lệnh Tổng khởi nghĩa.',
  },
  {
    date: '14–15/8',
    title: 'Hội nghị toàn quốc của Đảng',
    body: 'Quyết định Tổng khởi nghĩa và thống nhất nguyên tắc chỉ đạo.',
  },
  {
    date: '16/8',
    title: 'Quốc dân Đại hội khai mạc',
    body: 'Tán thành Tổng khởi nghĩa, cử Ủy ban Dân tộc Giải phóng Việt Nam do Hồ Chí Minh làm Chủ tịch.',
  },
];

function TanTraoSlide() {
  return (
    <article className="flex flex-1 flex-col gap-5 bg-[#EFE5CF] p-5 text-[#1A1916] sm:p-8 lg:px-12">
      <h2 className="text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">Quyết định tại Tân Trào</h2>
      <div className="grid flex-1 items-stretch gap-5 lg:grid-cols-[1.25fr_1fr] lg:gap-8">
        <ol className="flex flex-col justify-center divide-y divide-[#524838]/25">
          {TAN_TRAO_DECISIONS.map(({ date, title, body }) => (
            <li key={date} className="grid grid-cols-[4.7rem_1fr] gap-3 py-3 sm:grid-cols-[7rem_1fr] sm:py-5 lg:grid-cols-[9rem_1fr]">
              <span className="font-mono text-lg font-bold whitespace-nowrap text-[#8D342B] sm:text-2xl lg:text-3xl">{date}</span>
              <div className="border-l-2 border-[#A83B32]/65 pl-3 sm:pl-5">
                <h3 className="text-lg font-bold sm:text-2xl">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#524838] sm:text-lg">{body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="flex h-72 self-center overflow-hidden rounded-xl border border-[#524838] lg:h-[420px]">
          <PhotoViewer imageIds={['order-one-scan']} fullBleed />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-lg border-l-4 border-[#A83B32] bg-[#E4D6B8] px-4 py-3 sm:px-6">
        <p className="font-semibold text-[#524838]">Ba nguyên tắc chỉ đạo</p>
        <ul className="flex flex-wrap gap-x-7 gap-y-1 font-serif-heading text-base font-bold sm:text-xl">
          <li>Tập trung</li>
          <li>Thống nhất</li>
          <li>Kịp thời</li>
        </ul>
      </div>
    </article>
  );
}

function UprisingSlide() {
  return (
    <article className="flex flex-1 flex-col gap-5 bg-[#EFE5CF] p-5 text-[#1A1916] sm:p-8 lg:px-12">
      <h2 className="text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">Nhân dân giành chính quyền</h2>
      <div className="grid flex-1 items-stretch gap-5 lg:grid-cols-[1.08fr_1fr] lg:gap-8">
        <div className="flex h-72 self-center overflow-hidden rounded-xl border border-[#524838] lg:h-[465px]">
          <PhotoViewer imageIds={EVENTS_MAP.hanoi.imageIds} fullBleed />
        </div>
        <div className="flex flex-col justify-center gap-4">
          <dl className="overflow-hidden rounded-xl border border-[#524838]/35 bg-[#F7F0DF]">
            <div className="flex flex-col gap-1.5 p-4 sm:p-5">
              <dt className="flex flex-wrap items-baseline gap-2 text-lg font-semibold sm:text-xl"><time dateTime="1945-08-17" className="font-mono font-bold text-[#8D342B]">17/8</time> Hà Nội biểu dương lực lượng</dt>
              <dd className="text-sm leading-relaxed text-[#524838] sm:text-base">Cuộc mít tinh tại Nhà hát Lớn chuyển thành cuộc biểu dương ủng hộ Việt Minh.</dd>
            </div>
            <div className="flex flex-col gap-1.5 bg-[#76302C] p-4 text-[#F7F0DF] sm:p-5">
              <dt className="flex flex-wrap items-baseline gap-2 text-lg font-semibold sm:text-xl"><time dateTime="1945-08-19" className="font-mono font-bold text-[#F4D99E]">19/8</time> Hà Nội giành chính quyền</dt>
              <dd className="text-sm leading-relaxed sm:text-base">Quần chúng tiếp quản các công sở trọng yếu, trong đó có Phủ Khâm sai.</dd>
            </div>
          </dl>
          <dl className="grid grid-cols-2 divide-x divide-[#524838]/30 rounded-lg border border-[#524838]/25 bg-[#E4D6B8]">
            <div className="px-4 py-3">
              <dt className="font-mono text-lg font-bold text-[#8D342B] sm:text-xl"><time dateTime="1945-08-23">23/8</time></dt>
              <dd className="mt-1 text-sm font-semibold sm:text-base">Huế giành chính quyền</dd>
            </div>
            <div className="px-4 py-3">
              <dt className="font-mono text-lg font-bold text-[#8D342B] sm:text-xl"><time dateTime="1945-08-25">25/8</time></dt>
              <dd className="mt-1 text-sm font-semibold sm:text-base">Sài Gòn giành chính quyền</dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  );
}

function IndependenceSlide() {
  return (
    <article className="doc-vignette grid flex-1 gap-6 bg-[#24211C] p-5 text-[#F2E4C9] sm:p-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 lg:px-12">
      <div className="flex flex-col justify-center">
        <time dateTime="1945-09-02" className="font-serif-heading text-6xl leading-none font-bold text-[#D8B779] sm:text-8xl lg:text-[7.5rem]">02.09</time>
        <h2 className="mt-4 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">Tuyên ngôn Độc lập</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E6D8BC] sm:text-xl lg:text-2xl">Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình, Hà Nội.</p>
        <p className="mt-6 rounded-lg border-l-4 border-[#D8B779] bg-[#76302C] px-4 py-4 text-lg leading-snug font-semibold text-[#F7F0DF] sm:px-6 sm:text-2xl">
          Khai sinh nước Việt Nam Dân chủ Cộng hòa.
        </p>
      </div>
      <div className="flex h-80 self-center overflow-hidden rounded-xl border border-[#524838] lg:h-[550px]">
        <PhotoViewer imageIds={EVENTS_MAP.independence.imageIds} fullBleed />
      </div>
    </article>
  );
}
