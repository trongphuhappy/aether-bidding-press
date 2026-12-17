import React, { useMemo, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import type { MasterTipSection } from '@domain/entities/ExamBank';
import { normalizeVietnamese } from '@domain/services/searchService';
import { RichTipText } from './KeywordHighlight';

interface ExamTipsTabProps {
  masterTips: MasterTipSection[];
  onInspectQuestionId: (id: number) => void;
  onOpenQuanSu: () => void;
}

export const ExamTipsTab: React.FC<ExamTipsTabProps> = ({
  masterTips,
  onInspectQuestionId,
  onOpenQuanSu,
}) => {
  const [query, setQuery] = useState('');

  const filteredSections = useMemo(() => {
    const qNorm = normalizeVietnamese(query);
    if (!qNorm) return masterTips;
    return masterTips
      .map((sec) => {
        const titleHit = normalizeVietnamese(`${sec.title} ${sec.summary}`).includes(qNorm);
        const matchingItems = titleHit
          ? sec.items
          : sec.items.filter((item) =>
              normalizeVietnamese(`${item.key} ${item.rule} ${item.questions.join(' ')}`).includes(
                qNorm,
              ),
            );
        return { ...sec, items: matchingItems };
      })
      .filter((sec) => sec.items.length > 0);
  }, [masterTips, query]);

  return (
    <div className="space-y-8">
      {/* Header & Search */}
      <div className="rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <p className="sp-bracket opacity-75">
            [ 07 BẢNG TỔNG HỢP BÍ KÍP &amp; PHỄU CHIẾN THUẬT LỤI CHUẨN 94,2% ]
          </p>
          <h2 className="font-editorial text-[30px] sm:text-[36px] leading-tight">
            Bảng Nhớ Nhanh Con Số, Hạn Mức, Thời Hạn &amp; Mẹo Phòng Thi
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="relative w-full sm:w-80">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-55" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Lọc bí kíp: 500 triệu, 05 ngày, cấm thầu..."
              className="w-full pl-9 pr-3 py-2 rounded-full border border-[var(--sp-border-strong)] bg-transparent font-body text-[13px] focus:outline-none"
            />
          </div>
          <button type="button" onClick={onOpenQuanSu} className="sp-pill sp-pill-primary text-[11px]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Mở Quân Sư Soi Câu</span>
          </button>
        </div>
      </div>

      {/* 7 Structured Tip Sections */}
      {filteredSections.length === 0 ? (
        <p className="p-10 text-center font-body text-[14.5px] opacity-75 border border-dotted border-[var(--sp-border-strong)] rounded-[8px]">
          Không tìm thấy bí kíp nào khớp với “{query}”.
        </p>
      ) : (
        <div className="space-y-10">
          {filteredSections.map((section) => (
            <section
              key={section.id}
              className="rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] overflow-hidden"
            >
              <div className="px-5 sm:px-7 py-5 border-b border-[var(--sp-border-strong)] space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="sp-bracket px-2.5 py-0.5 rounded-full border border-[var(--sp-border-strong)]">
                    {section.badge}
                  </span>
                  <span className="font-tech text-[10.5px] opacity-65">
                    {section.items.length} QUY TẮC TRỌNG TÂM
                  </span>
                </div>
                <h3 className="font-editorial text-[26px] sm:text-[32px] leading-snug font-medium">
                  {section.title}
                </h3>
                <p className="font-body text-[13.5px] opacity-85 leading-relaxed">
                  {section.summary}
                </p>
              </div>

              <div className="divide-y divide-dotted divide-[var(--sp-border-strong)] px-5 sm:px-7">
                {section.items.map((item, idx) => (
                  <div key={idx} className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                    <div className="lg:col-span-4 space-y-2">
                      <h4 className="font-body text-[15px] font-semibold leading-snug">
                        {item.key}
                      </h4>
                      {item.questions.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          {item.questions.map((qId) => (
                            <button
                              key={qId}
                              type="button"
                              onClick={() => onInspectQuestionId(qId)}
                              className="font-tech text-[10px] px-2 py-0.5 rounded border border-[var(--sp-border-strong)] hover:bg-[var(--sp-fg)] hover:text-[var(--sp-bg)] transition cursor-pointer"
                            >
                              Câu #{qId}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-8 font-body text-[14px] opacity-90">
                      <RichTipText text={item.rule} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
