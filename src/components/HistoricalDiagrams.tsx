import { ArrowRight, Shield, Users, MapPin } from 'lucide-react';

export function StrategicShiftDiagram() {
  const nodes = [
    {
      id: 'TW lần thứ 6',
      date: '11/1939',
      title: 'Hội nghị TW lần thứ 6',
      detail: 'Mở đầu chuyển hướng trong bối cảnh Thế chiến II, trước khi Nhật vào Đông Dương (09/1940)',
    },
    {
      id: 'TW lần thứ 7',
      date: '11/1940',
      title: 'Hội nghị TW lần thứ 7',
      detail: 'Tiếp tục chủ trương — giữ lực lượng Bắc Sơn',
    },
    {
      id: 'TW lần thứ 8',
      date: '05/1941',
      title: 'Hội nghị TW lần thứ 8',
      detail: 'Hoàn chỉnh chuyển hướng — lập Mặt trận Việt Minh, dự kiến từ khởi nghĩa từng phần tiến lên tổng khởi nghĩa',
    },
  ];

  return (
    <div
      className="rounded-xl border border-[#524838] bg-[#171613]/90 p-4"
      aria-label="Sơ đồ ba hội nghị chuyển hướng chiến lược TW lần thứ 6, TW lần thứ 7, TW lần thứ 8"
    >
      <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-wider text-[#D8B779]">
        <span>Sơ đồ học thuật · Chuyển hướng chiến lược</span>
        <span>1939 → 1941</span>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {nodes.map((node, index) => (
          <div key={node.id} className="relative flex items-stretch">
            <div className="flex-1 rounded-lg border border-[#524838] bg-[#24211C] p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#D8B779]">
                  {node.id}
                </span>
                <span className="font-mono text-xs text-[#BFB299]">{node.date}</span>
              </div>
              <p className="mt-1 font-serif-heading text-sm font-semibold text-[#F2E4C9]">
                {node.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#BFB299]">
                {node.detail}
              </p>
            </div>
            {index < nodes.length - 1 && (
              <div className="hidden items-center px-1.5 text-[#D8B779] md:flex" aria-hidden="true">
                <ArrowRight className="h-4 w-4" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ThreePillarsDiagram() {
  const pillars = [
    {
      icon: Users,
      title: 'Lực lượng chính trị',
      items: ['Hội cứu quốc (9 châu Cao Bằng)', 'Báo Cứu quốc (số đầu 25/01/1942)', 'Đề cương văn hóa (1943)'],
    },
    {
      icon: Shield,
      title: 'Lực lượng vũ trang',
      items: [
        'Nhánh Bắc Sơn: du kích Bắc Sơn → Cứu quốc quân (từ 1941)',
        'Nhánh Cao Bằng: Đội VNTTGPQ (22/12/1944, 34 chiến sĩ)',
        '15/5/1945: hai lực lượng hợp nhất thành Việt Nam Giải phóng quân',
      ],
    },
    {
      icon: MapPin,
      title: 'Căn cứ địa',
      items: ['Bắc Sơn – Võ Nhai', 'Cao Bằng (Pác Bó)', 'Mở rộng Việt Bắc'],
    },
  ];

  return (
    <div className="rounded-xl border border-[#524838] bg-[#171613]/90 p-4">
      <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-wider text-[#D8B779]">
        <span>Sơ đồ tự thiết kế · Ba trụ cột chuẩn bị lực lượng</span>
        <span>1940–1945</span>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="rounded-lg border border-[#524838] bg-[#24211C] p-3"
            >
              <div className="flex items-center gap-2 text-[#D8B779]">
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="font-serif-heading text-sm font-semibold text-[#F2E4C9]">
                  {pillar.title}
                </span>
              </div>
              <ul className="mt-2 space-y-1 text-xs text-[#BFB299]">
                {pillar.items.map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#D8B779]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function BuiltInSvgDiagram({
  diagramKey,
}: {
  diagramKey: 'ww2-context' | 'army-1944' | 'declaration';
}) {
  if (diagramKey === 'ww2-context') {
    return (
      <div className="flex h-full w-full flex-col justify-center gap-3 rounded-lg border border-[#524838] bg-[#171613] p-5">
        <p className="text-xs font-medium uppercase tracking-widest text-[#D8B779]">
          Sơ đồ bối cảnh 1939–1940 (nguồn S01, S02, S03)
        </p>
        <div className="space-y-2.5">
          {[
            { date: '01/09/1939', text: 'Thế chiến II bùng nổ → Pháp đàn áp phong trào dân chủ' },
            { date: '11/1939', text: 'TW lần thứ 6 tại Bà Điểm → đặt giải phóng dân tộc lên hàng đầu' },
            { date: '06–09/1940', text: 'Pháp thua Đức; Nhật vào Đông Dương sau TW lần thứ 6, làm mâu thuẫn dân tộc gay gắt hơn' },
            { date: '11/1940', text: 'TW lần thứ 7 tiếp tục chuyển hướng, giữ lực lượng Bắc Sơn' },
          ].map((step) => (
            <div
              key={step.date}
              className="flex items-center gap-3 rounded-md border border-[#524838]/80 bg-[#24211C] px-3 py-2"
            >
              <span className="w-24 shrink-0 font-mono text-xs font-semibold text-[#D8B779]">
                {step.date}
              </span>
              <span className="text-sm text-[#F2E4C9]">{step.text}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagramKey === 'army-1944') {
    return (
      <div className="flex h-full w-full flex-col justify-center gap-3 rounded-lg border border-[#524838] bg-[#171613] p-5">
        <p className="text-xs font-medium uppercase tracking-widest text-[#D8B779]">
          22/12/1944 · Rừng Trần Hưng Đạo, Cao Bằng (nguồn S06)
        </p>
        <h4 className="font-serif-heading text-xl font-semibold text-[#F2E4C9]">
          Đội Việt Nam Tuyên truyền Giải phóng quân
        </h4>
        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-lg border border-[#524838] bg-[#24211C] p-3">
            <div className="font-serif-heading text-2xl font-bold text-[#D8B779]">34</div>
            <div className="mt-1 text-xs text-[#BFB299]">Chiến sĩ ban đầu</div>
          </div>
          <div className="rounded-lg border border-[#524838] bg-[#24211C] p-3">
            <div className="font-serif-heading text-sm font-semibold text-[#F2E4C9]">Hoàng Sâm</div>
            <div className="mt-1 text-xs text-[#BFB299]">Đội trưởng</div>
          </div>
          <div className="rounded-lg border border-[#524838] bg-[#24211C] p-3">
            <div className="font-serif-heading text-sm font-semibold text-[#F2E4C9]">Xích Thắng</div>
            <div className="mt-1 text-xs text-[#BFB299]">Chính trị viên</div>
          </div>
        </div>
        <p className="text-xs leading-relaxed text-[#BFB299]">
          Đội giành hai thắng lợi đầu tại Phai Khắt và Nà Ngần. Ngày 15/5/1945, Đội hợp nhất với Cứu quốc quân thành Việt Nam Giải phóng quân.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-center gap-3 rounded-lg border border-[#524838] bg-[#171613] p-5">
      <p className="text-xs font-medium uppercase tracking-widest text-[#D8B779]">
        Tiến trình Tổng khởi nghĩa 13/08 – 02/09/1945 (nguồn S08, S16–S18)
      </p>
      <div className="grid grid-cols-2 gap-2.5">
        {[
          { date: '13/08 · 14–15/08', label: 'Quân lệnh số 1 · Hội nghị toàn quốc của Đảng' },
          { date: '15/08 · 16–17/08', label: 'Nhật hoàng phát thanh · Quốc dân Đại hội Tân Trào' },
          { date: '17–30/08', label: 'Hà Nội (19/8), Huế (23/8), Sài Gòn (25/8) · Công bố Chính phủ (28/8) · Lễ thoái vị (30/8)' },
          { date: '02/09/1945', label: 'Tuyên ngôn Độc lập tại Quảng trường Ba Đình' },
        ].map((item) => (
          <div
            key={item.date}
            className="rounded-md border border-[#524838] bg-[#24211C] p-3"
          >
            <div className="font-mono text-xs font-semibold text-[#D8B779]">{item.date}</div>
            <div className="mt-1 text-xs leading-snug text-[#F2E4C9]">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
