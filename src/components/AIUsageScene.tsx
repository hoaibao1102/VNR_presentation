import { useState } from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { AI_ETHICS_PRINCIPLES, AI_USAGE_ENTRIES, TEAM_MEMBERS } from '../data/aiUsage';
import { SOURCES } from '../data/sources';

export function AIUsageScene() {
  const [tab, setTab] = useState<'ai' | 'sources'>('ai');

  return (
    <section className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden rounded-2xl border border-[#524838] bg-[#24211C] p-4 lg:p-6">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#524838]/70 pb-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#D8B779]">
            Minh bạch học thuật · S01–S15
          </p>
          <h2 className="mt-0.5 font-serif-heading text-2xl font-bold text-[#F2E4C9]">
            AI Usage, Kiểm chứng &amp; Nguồn tư liệu
          </h2>
        </div>

        <div className="inline-flex rounded-lg border border-[#524838] bg-[#171613] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setTab('ai')}
            className={`rounded-md px-3 py-1.5 transition ${
              tab === 'ai'
                ? 'bg-[#D8B779] font-semibold text-[#171613]'
                : 'text-[#BFB299] hover:text-[#F2E4C9]'
            }`}
          >
            Nhật ký AI &amp; Phân công
          </button>
          <button
            type="button"
            onClick={() => setTab('sources')}
            className={`rounded-md px-3 py-1.5 transition ${
              tab === 'sources'
                ? 'bg-[#D8B779] font-semibold text-[#171613]'
                : 'text-[#BFB299] hover:text-[#F2E4C9]'
            }`}
          >
            Nguồn tư liệu (S01–S15)
          </button>
        </div>
      </div>

      {tab === 'ai' ? (
        <div className="doc-scrollbar flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-1">
          {/* AI Usage Log Table */}
          <div className="overflow-hidden rounded-xl border border-[#524838] bg-[#171613]">
            <div className="border-b border-[#524838] bg-[#2D2923] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#D8B779]">
              Nhật ký sử dụng công cụ AI
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-[#524838]/70 text-[#BFB299]">
                  <tr>
                    <th className="px-3.5 py-2">Công cụ</th>
                    <th className="px-3.5 py-2">Mục đích</th>
                    <th className="px-3.5 py-2">Đầu ra</th>
                    <th className="px-3.5 py-2">Người kiểm chứng</th>
                    <th className="px-3.5 py-2">Nguồn đối chiếu</th>
                    <th className="px-3.5 py-2">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#524838]/50">
                  {AI_USAGE_ENTRIES.map((entry) => (
                    <tr key={entry.tool}>
                      <td className="px-3.5 py-2 font-semibold text-[#D8B779]">{entry.tool}</td>
                      <td className="px-3.5 py-2 text-[#F2E4C9]">{entry.purpose}</td>
                      <td className="px-3.5 py-2 text-[#BFB299]">{entry.output}</td>
                      <td className="px-3.5 py-2 text-[#F2E4C9]">{entry.verifier}</td>
                      <td className="px-3.5 py-2 text-[#BFB299]">{entry.source}</td>
                      <td className="px-3.5 py-2 text-[#D8B779]">{entry.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Principles + Team Run of Show */}
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <div className="rounded-xl border border-[#524838] bg-[#171613] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D8B779]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Nguyên tắc liêm chính học thuật</span>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#F2E4C9]/90">
                {AI_ETHICS_PRINCIPLES.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8B779]" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#524838] bg-[#171613]">
              <div className="border-b border-[#524838] bg-[#2D2923] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#D8B779]">
                Phân công nhóm 1 (25 phút / 40 phút)
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#524838]/70 text-[#BFB299]">
                    <tr>
                      <th className="px-3 py-1.5">Thành viên</th>
                      <th className="px-3 py-1.5">Nội dung</th>
                      <th className="px-3 py-1.5">Vai trò</th>
                      <th className="px-3 py-1.5 text-right">Thời lượng</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#524838]/50">
                    {TEAM_MEMBERS.map((m) => (
                      <tr key={m.studentId}>
                        <td className="px-3 py-1.5 font-medium text-[#F2E4C9]">
                          {m.name} <span className="font-mono text-[#BFB299]">({m.studentId})</span>
                        </td>
                        <td className="px-3 py-1.5 text-[#BFB299]">{m.chapterTitle}</td>
                        <td className="px-3 py-1.5 text-[#BFB299]">{m.role}</td>
                        <td className="px-3 py-1.5 text-right font-mono text-[#D8B779]">
                          {m.duration25m} / {m.duration40m}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="doc-scrollbar min-h-0 flex-1 overflow-y-auto rounded-xl border border-[#524838] bg-[#171613] p-4">
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
            {SOURCES.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-lg border border-[#524838]/70 bg-[#24211C] p-3 text-xs transition hover:border-[#D8B779]"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono font-bold text-[#D8B779]">{s.id}</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 shrink-0 text-[#BFB299] group-hover:text-[#D8B779]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 font-medium text-[#F2E4C9]">{s.label}</p>
                {s.note && <p className="mt-1 text-[11px] text-[#BFB299]">{s.note}</p>}
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
