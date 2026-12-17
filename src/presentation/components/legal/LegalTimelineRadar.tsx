import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarClock, ExternalLink, Scale, ArrowUpRight } from 'lucide-react';
import type { LegalUpdate } from '@domain/entities/LegalUpdate';
import type { Book, LegalValidityStatus } from '@domain/entities/Book';
import {
  daysUntilEffectiveDate,
  filterUpdates,
  getLegalStatusLabel,
  sortUpdatesChronologically,
} from '@domain/services/legalStatusService';

interface LegalTimelineRadarProps {
  updates: LegalUpdate[];
  books: Book[];
  compact?: boolean;
}

export const LegalTimelineRadar: React.FC<LegalTimelineRadarProps> = ({
  updates,
  books,
  compact = false,
}) => {
  const [statusFilter, setStatusFilter] = useState<LegalValidityStatus | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<LegalUpdate['documentType'] | 'all'>('all');

  const bookMap = useMemo(() => new Map(books.map((b) => [b.slug, b])), [books]);

  const filtered = useMemo(() => {
    const sorted = sortUpdatesChronologically(updates, 'desc');
    const result = filterUpdates(sorted, { status: statusFilter, type: typeFilter });
    return compact ? result.slice(0, 4) : result;
  }, [updates, statusFilter, typeFilter, compact]);

  const daysToLaw2026 = daysUntilEffectiveDate('2027-03-01');

  return (
    <div className="space-y-6">
      {/* Countdown Callout for Law 60/2026/QH16 */}
      <div className="rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 font-tech text-[10.5px] uppercase tracking-[0.08em]">
            <span className="px-2 py-0.5 rounded bg-indigo-900 text-indigo-100">
              CẬP NHẬT MỚI NHẤT · 21/11/2026
            </span>
            <span className="opacity-75">QUỐC HỘI KHÓA XVI THÔNG QUA</span>
          </div>
          <h3 className="font-editorial text-[26px] sm:text-[32px] leading-tight">
            Luật Đấu thầu số 60/2026/QH16 — Lộ trình hiệu lực 01/03/2027
          </h3>
          <p className="font-body text-[14px] opacity-85 max-w-2xl leading-relaxed">
            Thay thế Luật Đấu thầu 22/2023/QH15 với 8 chương, 59 điều: mở rộng quyền tự chủ mua sắm,
            xếp hạng kỹ thuật trước với gói thầu công nghệ và giám sát AI chống thông thầu.
          </p>
        </div>

        <div className="shrink-0 rounded-[6px] border border-[var(--sp-border-strong)] px-5 py-3.5 text-center bg-black/5 dark:bg-white/5">
          <div className="flex items-center justify-center gap-1.5 font-tech text-[10px] uppercase tracking-wider opacity-75">
            <CalendarClock className="w-3.5 h-3.5" />
            <span>MỐC CHUYỂN TIẾP</span>
          </div>
          <p className="font-editorial text-[34px] leading-none mt-1 font-medium">
            {daysToLaw2026 > 0 ? `${daysToLaw2026} ngày` : 'Đang hiệu lực'}
          </p>
          <p className="font-tech text-[10px] uppercase opacity-70 mt-1">ĐẾN 01/03/2027</p>
        </div>
      </div>

      {/* Filters (Full Mode) */}
      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--sp-border)]">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['all', 'Tất cả hiệu lực'],
                ['upcoming', 'Sắp hiệu lực (2027)'],
                ['active', 'Đang hiệu lực'],
                ['amended', 'Hợp nhất nền tảng'],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setStatusFilter(value)}
                className={`sp-pill text-[11px] ${
                  statusFilter === value ? 'sp-pill-primary' : ''
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'Luật', 'Nghị định', 'Thông tư'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`font-tech text-[11px] uppercase px-3 py-1 rounded border transition cursor-pointer ${
                  typeFilter === t
                    ? 'border-[var(--sp-fg)] bg-[var(--sp-fg)] text-[var(--sp-bg)]'
                    : 'border-[var(--sp-border)] opacity-75 hover:opacity-100'
                }`}
              >
                {t === 'all' ? 'Mọi cấp văn bản' : t}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Timeline Feed (Dotted Editorial Grid) */}
      <div className="divide-y divide-dotted divide-[var(--sp-border-strong)] border-t border-[var(--sp-border-strong)]">
        {filtered.map((item) => {
          const badgeStyle =
            item.status === 'upcoming'
              ? 'bg-indigo-900 text-indigo-100'
              : item.status === 'active'
                ? 'bg-emerald-900 text-emerald-100'
                : 'bg-stone-700 text-stone-100';

          return (
            <article key={item.id} className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Meta Column */}
              <div className="lg:col-span-4 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`font-tech text-[10px] px-2 py-0.5 rounded uppercase ${badgeStyle}`}>
                    {getLegalStatusLabel(item.status)}
                  </span>
                  <span className="font-tech text-[10.5px] uppercase opacity-75">
                    {item.documentType}
                  </span>
                </div>

                <h4 className="font-editorial text-[26px] leading-tight font-medium">
                  {item.documentNumber}
                </h4>
                <p className="font-body text-[13px] opacity-80">{item.issuingAuthority}</p>

                <div className="pt-2 font-tech text-[11px] space-y-1 opacity-75">
                  <p>BAN HÀNH: {item.issuedDate}</p>
                  <p className="font-semibold opacity-100">HIỆU LỰC: {item.effectiveDate}</p>
                </div>

                {item.replacesOrAmends && (
                  <p className="font-body text-[12px] italic opacity-75 pt-1">
                    {item.replacesOrAmends}
                  </p>
                )}
              </div>

              {/* Right Content Column */}
              <div className="lg:col-span-8 space-y-3.5">
                <h5 className="font-body text-[16px] font-medium leading-snug">{item.fullTitle}</h5>
                <p className="font-body text-[14px] leading-[1.7] opacity-85">{item.summary}</p>

                <ul className="space-y-1.5 font-body text-[13.5px] leading-[1.6]">
                  {item.keyChanges.map((change, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Scale className="w-3.5 h-3.5 mt-1 shrink-0 opacity-65" />
                      <span>{change}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-tech text-[10px] uppercase opacity-65">HỌC TRONG SÁCH:</span>
                    {item.relatedBookSlugs.map((slug) => {
                      const b = bookMap.get(slug);
                      if (!b) return null;
                      return (
                        <Link
                          key={slug}
                          to={`/book/${slug}`}
                          className="inline-flex items-center gap-1 font-tech text-[10.5px] px-2.5 py-1 rounded-full border border-[var(--sp-border-strong)] hover:bg-[var(--sp-fg)] hover:text-[var(--sp-bg)] transition"
                        >
                          <span>
                            {b.volumeNumber}: {b.shortTitle}
                          </span>
                          <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      );
                    })}
                  </div>

                  <a
                    href={item.officialReferenceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-tech text-[11px] underline underline-offset-4 opacity-80 hover:opacity-100"
                  >
                    <span>Cổng văn bản chính thức</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
