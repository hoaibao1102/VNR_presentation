import { useState } from 'react';

export type RebusId =
  | 'ao-dai'
  | 'bao-thuc'
  | 'can-bang'
  | 'bong-da'
  | 'mua-da'
  | 'mat-ma'
  | 'dong-ho'
  | 'hanh-ly'
  | 'hoa-hau'
  | 'lich-su';

interface RebusPair {
  leftSrc?: string;
  leftAlt: string;
  leftCalendar?: boolean;
  rightSrc: string;
  rightAlt: string;
  rightContain?: boolean;
}

const REBUS_IMAGES: Record<RebusId, RebusPair> = {
  'ao-dai': {
    leftSrc: '/assets/rebus/ao.jpg',
    leftAlt: 'Chiếc áo',
    rightSrc: '/assets/rebus/duong.jpg',
    rightAlt: 'Con đường dài',
  },
  'bao-thuc': {
    leftSrc: '/assets/rebus/bao.jpg',
    leftAlt: 'Tờ báo',
    rightSrc: '/assets/rebus/thuc-day.jpg',
    rightAlt: 'Người thức dậy buổi sáng',
  },
  'can-bang': {
    leftSrc: '/assets/rebus/can.jpg',
    leftAlt: 'Cái cân',
    rightSrc: '/assets/rebus/dau-bang.png',
    rightAlt: 'Dấu bằng',
    rightContain: true,
  },
  'bong-da': {
    leftSrc: '/assets/rebus/bong.jpg',
    leftAlt: 'Quả bóng',
    rightSrc: '/assets/rebus/da.jpg',
    rightAlt: 'Tảng đá',
  },
  'mua-da': {
    leftSrc: '/assets/rebus/mua.jpg',
    leftAlt: 'Cơn mưa',
    rightSrc: '/assets/rebus/da.jpg',
    rightAlt: 'Tảng đá',
  },
  'mat-ma': {
    leftSrc: '/assets/rebus/mat-ong.jpg',
    leftAlt: 'Hũ mật ong vàng óng',
    rightSrc: '/assets/rebus/ngua.jpg',
    rightAlt: 'Tượng một con ngựa',
  },
  'dong-ho': {
    leftSrc: '/assets/rebus/dong-tien.jpg',
    leftAlt: 'Đồng xu',
    rightSrc: '/assets/rebus/ho.jpg',
    rightAlt: 'Hồ nước',
  },
  'hanh-ly': {
    leftSrc: '/assets/rebus/hanh.jpg',
    leftAlt: 'Củ hành',
    rightSrc: '/assets/rebus/sach-ly.jpg',
    rightAlt: 'Sách giáo khoa Vật Lý',
  },
  'hoa-hau': {
    leftSrc: '/assets/rebus/hoa.jpg',
    leftAlt: 'Bông hoa hướng dương nở rộ',
    rightSrc: '/assets/rebus/vuong-mien.jpg',
    rightAlt: 'Quân Hậu trong cờ vua',
  },
  'lich-su': {
    leftCalendar: true,
    leftAlt: 'Tờ lịch ngày 02 tháng 9',
    rightSrc: '/assets/rebus/su-tu.jpg',
    rightAlt: 'Con sư tử',
  },
};

function RebusImage({ src, alt, className }: { src?: string; alt: string; className: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <span className="p-3 text-center text-sm font-medium text-[#D8B779]">{alt}</span>;
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

export function RebusIllustration({ id }: { id: RebusId }) {
  const pair = REBUS_IMAGES[id];

  return (
    <div className="flex w-full items-center justify-center gap-4 sm:gap-6">
      <div className="flex h-60 flex-1 items-center justify-center overflow-hidden rounded-xl border-2 border-[#D8B779]/60 bg-[#24211C] p-1.5 shadow-lg sm:h-72 lg:h-[340px]">
        {pair.leftCalendar ? (
          <div
            role="img"
            aria-label={pair.leftAlt}
            className="flex h-full w-full flex-col overflow-hidden rounded-lg border-2 border-[#1A1916] bg-[#EFE5CF] text-[#1A1916]"
          >
            <div className="bg-[#A83B32] py-2.5 text-center font-mono text-sm font-bold uppercase tracking-widest text-[#EFE5CF] sm:text-base">
              THÁNG 9 · NĂM 1945
            </div>
            <div className="flex flex-1 flex-col items-center justify-center">
              <span className="font-serif-heading text-7xl font-black leading-none text-[#A83B32] sm:text-8xl">
                02
              </span>
              <span className="mt-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#524838] sm:text-sm">
                Chủ Nhật · Tờ Lịch
              </span>
            </div>
          </div>
        ) : (
          <RebusImage
            key={pair.leftSrc}
            src={pair.leftSrc}
            alt={pair.leftAlt}
            className="h-full w-full rounded-lg object-cover"
          />
        )}
      </div>

      <span
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#D8B779]/60 bg-[#24211C] font-mono text-3xl font-extrabold text-[#D8B779]"
      >
        +
      </span>

      <div
        className={`flex h-60 flex-1 items-center justify-center overflow-hidden rounded-xl border-2 border-[#D8B779]/60 p-1.5 shadow-lg sm:h-72 lg:h-[340px] ${
          pair.rightContain ? 'bg-[#EFE5CF]' : 'bg-[#24211C]'
        }`}
      >
        <RebusImage
          key={pair.rightSrc}
          src={pair.rightSrc}
          alt={pair.rightAlt}
          className={`h-full w-full rounded-lg ${
            pair.rightContain ? 'object-contain p-4' : 'object-cover'
          }`}
        />
      </div>
    </div>
  );
}
