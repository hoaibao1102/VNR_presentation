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

function displayDate(eventId: string) {
  return EVENTS_MAP[eventId].dateLabel.replace(/\/1945$/, '').replace(/(^|[–/])0(?=\d)/g, '$1');
}

function isoDate(eventId: string) {
  return EVENTS_MAP[eventId].dateLabel.split('/').reverse().join('-');
}

export function Chapter5View({ step, onSelectStep }: Chapter5ViewProps) {
  const reducedMotion = useReducedMotion();
  const slide = Math.min(step, C5_STEP.uprising);
  const isIndependence = step === C5_STEP.independence;

  return (
    <section aria-label="Tổng khởi nghĩa Tháng Tám" className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border-2 border-[#524838] bg-[#24211C] shadow-2xl">
      <nav aria-label="Chọn slide trong Chapter 5" className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#524838] bg-[#1C1A16] px-4 py-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B779]/40 bg-[#D8B779]/10 px-3 py-0.5 text-xs font-semibold text-[#D8B779]">
          Phần 05 · Phạm Văn Minh · SE183365
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1 rounded-lg border border-[#524838] bg-[#24211C] p-1">
            {SLIDE_LINKS.map(({ title, step: targetStep }) => (
              <button
                key={title}
                type="button"
                onClick={() => onSelectStep(targetStep)}
                aria-current={targetStep === slide ? 'step' : undefined}
                className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs transition ${
                  targetStep === slide
                    ? 'bg-[#D8B779] font-bold text-[#171613] shadow'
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
              className="flex items-center gap-1.5 rounded-md border border-[#D8B779]/45 px-3 py-1.5 text-xs font-semibold text-[#D8B779] transition hover:bg-[#D8B779] hover:text-[#171613]"
            >
              {isIndependence ? 'Về diễn biến tháng Tám' : `${EVENTS_MAP.independence.dateLabel.slice(0, 5)} · Tuyên ngôn Độc lập`}
              {!isIndependence && <ArrowRight aria-hidden="true" className="size-3.5" />}
            </button>
          )}
        </div>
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
    <article className="flex flex-1 flex-col justify-between gap-5 bg-[#EFE5CF] p-5 text-[#1A1916] sm:p-6 lg:gap-6 lg:px-8 lg:py-6">
      <div className="grid items-center gap-5 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
        <div>
          <h2 className="font-serif-heading max-w-3xl text-2xl leading-[1.15] font-bold sm:text-3xl lg:text-4xl">
            Thời cơ <span className="block text-[#A83B32]">ngàn năm có một</span>
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#524838] sm:text-base lg:text-lg">
            Vì sao phải giành chính quyền ngay trong tháng Tám?
          </p>
        </div>
        <div className="rounded-xl border border-[#524838]/35 border-l-4 border-l-[#A83B32] bg-[#F7F0DF] px-5 py-4 shadow-sm sm:px-6 lg:px-7">
          <time dateTime={isoDate('surrender')} className="font-serif-heading text-4xl leading-none font-bold tabular-nums text-[#A83B32] sm:text-5xl lg:text-6xl">{EVENTS_MAP.surrender.dateLabel.slice(0, 5).replace('/', '.')}</time>
          <p className="mt-2.5 max-w-xl text-sm font-semibold text-[#1A1916] sm:text-base lg:text-lg">Nhật hoàng công bố chấp nhận đầu hàng Đồng minh qua phát thanh</p>
        </div>
      </div>

      <figure className="rounded-xl border border-[#524838]/35 bg-[#F7F0DF] p-4 sm:px-6 sm:py-4">
        <figcaption className="text-center text-sm font-bold text-[#A83B32] sm:text-base">Khoảng thời cơ</figcaption>
        <div aria-hidden="true" className="relative mx-1 my-2.5 h-[2px] bg-[#A83B32]/60 before:absolute before:-top-[3px] before:-left-1 before:size-2 before:rounded-full before:bg-[#A83B32] after:absolute after:-top-[3px] after:-right-1 after:h-2 after:w-0.5 after:bg-[#A83B32]" />
        <div className="flex justify-between gap-4 text-sm font-semibold text-[#1A1916] sm:text-base">
          <span>Nhật chấp nhận đầu hàng</span>
          <span className="text-right">Quân Đồng minh vào Đông Dương giải giáp</span>
        </div>
      </figure>

      <dl className="grid gap-4 sm:grid-cols-2 lg:gap-6">
        <div className="rounded-xl border border-[#524838]/35 bg-[#F7F0DF] p-4">
          <dt className="text-base font-bold text-[#A83B32] sm:text-lg">Điều kiện khách quan</dt>
          <dd className="mt-1 text-sm leading-relaxed text-[#3A352D] sm:text-base">Chính quyền Trần Trọng Kim mất chỗ dựa.</dd>
        </div>
        <div className="rounded-xl border border-[#524838]/35 bg-[#F7F0DF] p-4">
          <dt className="text-base font-bold text-[#A83B32] sm:text-lg">Sự chuẩn bị trong nước</dt>
          <dd className="mt-1 text-sm leading-relaxed text-[#3A352D] sm:text-base">Việt Minh đã xây dựng cơ sở quần chúng và lực lượng cách mạng.</dd>
        </div>
      </dl>
    </article>
  );
}

const TAN_TRAO_DECISIONS = [
  {
    eventId: 'order',
    body: 'Đêm 13/8, khi có tin Nhật sắp đầu hàng, Ủy ban Khởi nghĩa toàn quốc phát lệnh Tổng khởi nghĩa.',
  },
  {
    eventId: 'conference',
    body: 'Quyết định Tổng khởi nghĩa và thống nhất nguyên tắc chỉ đạo.',
  },
  {
    eventId: 'congress',
    body: 'Khai mạc ngày 16/8; tán thành Tổng khởi nghĩa và bầu Ủy ban Dân tộc Giải phóng Việt Nam do Hồ Chí Minh làm Chủ tịch.',
  },
];

function TanTraoSlide() {
  return (
    <article className="flex flex-1 flex-col gap-4 bg-[#EFE5CF] p-5 text-[#1A1916] sm:p-6 lg:px-8">
      <h2 className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">Quyết định tại Tân Trào</h2>
      <div className="grid flex-1 items-stretch gap-5 lg:grid-cols-[1.25fr_1fr] lg:gap-8">
        <ol className="flex flex-col justify-center divide-y divide-[#524838]/25">
          {TAN_TRAO_DECISIONS.map(({ eventId, body }) => (
            <li key={eventId} className="grid grid-cols-[4.7rem_1fr] gap-3 py-3 sm:grid-cols-[6.5rem_1fr] sm:py-4 lg:grid-cols-[7.5rem_1fr]">
              <span className="font-mono text-base font-bold whitespace-nowrap text-[#8D342B] sm:text-lg lg:text-xl">{displayDate(eventId)}</span>
              <div className="border-l-2 border-[#A83B32]/65 pl-3 sm:pl-4">
                <h3 className="text-base font-bold sm:text-lg">{EVENTS_MAP[eventId].title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#524838] sm:text-base">{body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="flex h-60 self-center overflow-hidden rounded-xl border border-[#524838] lg:h-[340px]">
          <PhotoViewer imageIds={['order-one-scan']} fullBleed />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-lg border-l-4 border-[#A83B32] bg-[#E4D6B8] px-4 py-2.5 sm:px-5">
        <p className="text-sm font-semibold text-[#524838] sm:text-base">Ba nguyên tắc chỉ đạo</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-1 font-serif-heading text-sm font-bold sm:text-base">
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
    <article className="flex flex-1 flex-col gap-4 bg-[#EFE5CF] p-5 text-[#1A1916] sm:p-6 lg:px-8">
      <h2 className="text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">Nhân dân giành chính quyền</h2>
      <div className="grid flex-1 items-stretch gap-5 lg:grid-cols-[1.08fr_1fr] lg:gap-8">
        <div className="flex h-60 self-center overflow-hidden rounded-xl border border-[#524838] lg:h-[360px]">
          <PhotoViewer imageIds={EVENTS_MAP.hanoi.imageIds} fullBleed />
        </div>
        <div className="flex flex-col justify-center gap-3.5">
          <dl className="overflow-hidden rounded-xl border border-[#524838]/35 bg-[#F7F0DF]">
            <div className="flex flex-col gap-1 p-3.5 sm:p-4">
              <dt className="flex flex-wrap items-baseline gap-2 text-base font-semibold sm:text-lg"><time dateTime="1945-08-17" className="font-mono font-bold text-[#8D342B]">17/8</time> Hà Nội biểu dương lực lượng</dt>
              <dd className="text-sm leading-relaxed text-[#524838] sm:text-base">Cuộc mít tinh tại Nhà hát Lớn chuyển thành cuộc biểu dương ủng hộ Việt Minh.</dd>
            </div>
            <div className="flex items-baseline gap-2 border-t border-[#524838]/25 px-3.5 py-2 text-sm sm:px-4">
              <dt><time dateTime={isoDate('provinces')} className="font-mono font-bold text-[#8D342B]">{displayDate('provinces')}</time></dt>
              <dd>Bắc Giang, Hải Dương, Hà Tĩnh và Quảng Nam giành chính quyền tại tỉnh lỵ</dd>
            </div>
            <div className="flex flex-col gap-1 bg-[#76302C] p-3.5 text-[#F7F0DF] sm:p-4">
              <dt className="flex flex-wrap items-baseline gap-2 text-base font-semibold sm:text-lg"><time dateTime={isoDate('hanoi')} className="font-mono font-bold text-[#F4D99E]">{displayDate('hanoi')}</time> {EVENTS_MAP.hanoi.title}</dt>
              <dd className="text-sm leading-relaxed sm:text-base">Quần chúng tiếp quản các công sở trọng yếu, trong đó có Phủ Khâm sai.</dd>
            </div>
          </dl>
          <dl className="grid grid-cols-2 divide-x divide-[#524838]/30 rounded-lg border border-[#524838]/25 bg-[#E4D6B8]">
            <div className="px-4 py-2.5">
              <dt className="font-mono text-base font-bold text-[#8D342B] sm:text-lg"><time dateTime={isoDate('hue')}>{displayDate('hue')}</time></dt>
              <dd className="mt-0.5 text-sm font-semibold sm:text-base">{EVENTS_MAP.hue.title}</dd>
            </div>
            <div className="px-4 py-2.5">
              <dt className="font-mono text-base font-bold text-[#8D342B] sm:text-lg"><time dateTime={isoDate('saigon')}>{displayDate('saigon')}</time></dt>
              <dd className="mt-0.5 text-sm font-semibold sm:text-base">{EVENTS_MAP.saigon.title}</dd>
            </div>
          </dl>
          <p className="text-sm leading-snug text-[#524838]"><time dateTime={isoDate('victory')} className="font-mono font-bold text-[#8D342B]">{displayDate('victory')}</time> · Công bố danh sách Chính phủ Lâm thời<br /><time dateTime={isoDate('abdication')} className="font-mono font-bold text-[#8D342B]">{displayDate('abdication')}</time> · Bảo Đại làm lễ thoái vị</p>
        </div>
      </div>
    </article>
  );
}

function IndependenceSlide() {
  return (
    <article className="grid flex-1 gap-5 bg-[#EFE5CF] p-5 text-[#1A1916] sm:p-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8 lg:px-8">
      <div className="flex flex-col justify-center">
        <time dateTime={isoDate('independence')} className="font-serif-heading text-4xl leading-none font-bold text-[#A83B32] sm:text-5xl lg:text-6xl">{EVENTS_MAP.independence.dateLabel.slice(0, 5).replace('/', '.')}</time>
        <h2 className="font-serif-heading mt-3 text-2xl leading-tight font-bold sm:text-3xl lg:text-4xl">Tuyên ngôn Độc lập</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#3A352D] sm:text-base lg:text-lg">Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình, Hà Nội.</p>
        <p className="mt-4 rounded-lg border-l-4 border-[#D8B779] bg-[#24211C] px-4 py-3 text-base leading-snug font-semibold text-[#F2E4C9] sm:px-5 sm:text-lg">
          Khai sinh nước Việt Nam Dân chủ Cộng hòa.
        </p>
      </div>
      <div className="flex h-64 self-center overflow-hidden rounded-xl border border-[#524838] lg:h-[400px]">
        <PhotoViewer imageIds={EVENTS_MAP.independence.imageIds} fullBleed />
      </div>
    </article>
  );
}
