import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Lightbulb,
  Play,
  RotateCcw,
  Star,
  Target,
  Trash2,
  XCircle,
  Zap,
} from 'lucide-react';
import type {
  ExamBankProgress,
  ExamBankQuestion,
  ExamSpecialFilter,
  ExamTopic,
  MockExamConfig,
} from '@domain/entities/ExamBank';
import { SPECIAL_GROUPS } from '@domain/services/examBankService';

interface ExamOverviewTabProps {
  questions: ExamBankQuestion[];
  topics: ExamTopic[];
  progress: ExamBankProgress;
  onJumpSpeed: (filter: { topicId?: string; special?: ExamSpecialFilter }) => void;
  onJumpPractice: (filter: { topicId?: string; special?: ExamSpecialFilter }) => void;
  onJumpTips: () => void;
  onStartMockExam: (config: MockExamConfig) => void;
  onClearHistory: () => void;
}

export const ExamOverviewTab: React.FC<ExamOverviewTabProps> = ({
  questions,
  topics,
  progress,
  onJumpSpeed,
  onJumpPractice,
  onJumpTips,
  onStartMockExam,
  onClearHistory,
}) => {
  const totalCount = questions.length;
  const trapCount = questions.filter((q) => q.isTrap).length;
  const masteredSet = new Set(progress.masteredIds);
  const masteredCount = progress.masteredIds.length;
  const unmasteredCount = Math.max(0, totalCount - masteredCount);
  const wrongIds = Object.entries(progress.wrongCounts)
    .filter(([, cnt]) => cnt > 0)
    .map(([id]) => Number(id));
  const bookmarkedCount = progress.bookmarkedIds.length;

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}p ${s < 10 ? '0' : ''}${s}s`;
  };

  return (
    <div className="space-y-12">
      {/* Hero Launch Banner */}
      <section className="rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-6 sm:p-8 space-y-6">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 font-tech text-[10.5px] uppercase tracking-wider">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-900 text-emerald-100">
              BỘ 340 CÂU SÁT HẠCH CHỨNG CHỈ ĐẤU THẦU
            </span>
            <span className="opacity-75">LUẬT 90/2025/QH15 · NĐ 214/2025/NĐ-CP · TT 79 &amp; 80/2025</span>
          </div>
          <h2 className="font-editorial text-[34px] sm:text-[44px] leading-[1.06]">
            Học Siêu Tốc 340 Câu, Mẹo Lụi Chuẩn &amp; Phòng Thi Thử Sát Hạch
          </h2>
          <p className="font-body text-[14.5px] leading-[1.7] max-w-3xl opacity-88">
            Tích hợp đầy đủ ngân hàng <strong>340 câu hỏi chính thức</strong>, bộ lọc{' '}
            <strong>72 câu bẫy dễ sai nhất</strong>, 7 bảng bí kíp con số – thời hạn – tỷ lệ,{' '}
            <strong>Quân Sư Đấu Thầu</strong> soi xác suất 94,2% và phòng thi bấm giờ chấm thang
            100 chuẩn Thông tư Bộ Tài chính.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onJumpSpeed({ special: 'TRAP' })}
            className="sp-pill sp-pill-primary"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Học Ngay {trapCount} Câu Bẫy</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onStartMockExam({
                modeName: 'Đề chuẩn sát hạch 60 câu',
                count: 60,
                durationSec: 60 * 60,
                shuffleQuestions: true,
                shuffleOptions: true,
              })
            }
            className="sp-pill"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Thi Thử Chuẩn 60 Câu (60 phút)</span>
          </button>
          <button type="button" onClick={onJumpTips} className="sp-pill">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Bí Kíp &amp; Mẹo Lụi Chuẩn</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onStartMockExam({
                modeName: 'Đề kiểm tra 72 câu bẫy',
                count: 72,
                durationSec: 60 * 60,
                onlyTraps: true,
                shuffleQuestions: true,
                shuffleOptions: true,
              })
            }
            className="sp-pill"
          >
            <Target className="w-3.5 h-3.5" />
            <span>Kiểm Tra 72 Câu Bẫy</span>
          </button>
        </div>
      </section>

      {/* 6 Clickable KPI Stat Cards */}
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {[
          {
            label: 'TỔNG NGÂN HÀNG',
            value: `${totalCount} câu`,
            sub: 'Đủ mẹo nhớ & giải thích',
            icon: BookOpen,
            accent: '',
            onClick: () => onJumpSpeed({ special: 'ALL' }),
          },
          {
            label: 'CÂU BẪY DỄ SAI',
            value: `${trapCount} câu`,
            sub: 'Bấm ôn riêng 72 bẫy',
            icon: Flame,
            accent: 'border-rose-700/50 bg-rose-500/8',
            onClick: () => onJumpSpeed({ special: 'TRAP' }),
          },
          {
            label: 'ĐÃ THUỘC LÒNG',
            value: `${masteredCount} câu`,
            sub: `Đạt ${Math.round((masteredCount / Math.max(1, totalCount)) * 100)}% ngân hàng`,
            icon: CheckCircle2,
            accent: 'border-emerald-700/45 bg-emerald-500/8',
            onClick: () => onJumpSpeed({ special: 'MASTERED' }),
          },
          {
            label: 'CHƯA THUỘC',
            value: `${unmasteredCount} câu`,
            sub: 'Bấm lọc câu chưa học',
            icon: Zap,
            accent: '',
            onClick: () => onJumpSpeed({ special: 'UNMASTERED' }),
          },
          {
            label: 'CÂU ĐANG SAI',
            value: `${wrongIds.length} câu`,
            sub: 'Bấm xoáy sâu câu sai',
            icon: XCircle,
            accent: wrongIds.length > 0 ? 'border-amber-700/50 bg-amber-500/10' : '',
            onClick: () => onJumpPractice({ special: 'WRONG' }),
          },
          {
            label: 'ĐÁNH DẤU SAO',
            value: `${bookmarkedCount} câu`,
            sub: 'Các câu khó đã lưu',
            icon: Star,
            accent: '',
            onClick: () => onJumpSpeed({ special: 'BOOKMARKED' }),
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={card.onClick}
              className={`text-left p-4 rounded-[6px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] hover:bg-[var(--sp-card-hover)] transition cursor-pointer flex flex-col justify-between space-y-2 ${card.accent}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-tech text-[9.5px] uppercase tracking-wider opacity-75">
                  {card.label}
                </span>
                <Icon className="w-3.5 h-3.5 opacity-70 shrink-0" />
              </div>
              <p className="font-editorial text-[30px] leading-none font-medium">{card.value}</p>
              <p className="font-body text-[11.5px] opacity-75">{card.sub}</p>
            </button>
          );
        })}
      </section>

      {/* Combined-Answer & Trap Statistics Panel (18 / 20 / 16 / 30 / 3) */}
      <section className="sp-rule-solid pt-5 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="sp-bracket opacity-80">
              [ THỐNG KÊ NHÓM ĐÁP ÁN GỘP &amp; BẪY ĐIỂN HÌNH — BẤM ĐỂ LỌC HỌC NGAY ]
            </p>
            <h3 className="font-editorial text-[28px] sm:text-[32px] leading-tight mt-1">
              Phân loại câu “Tất cả đều đúng” &amp; “Hai ý đều đúng”
            </h3>
          </div>
          <button type="button" onClick={onJumpTips} className="sp-pill text-[11px]">
            <span>Xem quy tắc 3 giây xử lý ↗</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            {
              count: SPECIAL_GROUPS.ALL_CORRECT_18.length,
              title: 'Chọn “Tất cả đều đúng”',
              desc: '18 câu chọn D chính xác',
              filter: 'ALL_CORRECT_18' as const,
              tone: 'border-emerald-700/45 bg-emerald-500/8',
            },
            {
              count: SPECIAL_GROUPS.TWO_CORRECT_20.length,
              title: 'Chọn “Hai ý (A&B / B&C)”',
              desc: '17 câu D + 3 câu C (9, 107, 252)',
              filter: 'TWO_CORRECT_20' as const,
              tone: 'border-emerald-700/45 bg-emerald-500/8',
            },
            {
              count: SPECIAL_GROUPS.TRAP_ALL_16.length,
              title: 'BẪY “Tất cả đúng” (KHÔNG D)',
              desc: '15/16 câu chọn A hoặc C!',
              filter: 'TRAP_ALL_16' as const,
              tone: 'border-rose-700/50 bg-rose-500/10',
            },
            {
              count: SPECIAL_GROUPS.TRAP_TWO_30.length,
              title: 'BẪY “Hai ý đúng” (CHỈ 1 Ý)',
              desc: '30 câu chỉ có 1 ý đúng duy nhất',
              filter: 'TRAP_TWO_30' as const,
              tone: 'border-amber-700/50 bg-amber-500/10',
            },
            {
              count: SPECIAL_GROUPS.ALL_WRONG_3.length,
              title: 'Chọn “Đều sai” (Chọn D)',
              desc: 'Duy nhất 3 câu: 296, 301, 314',
              filter: 'ALL_WRONG_3' as const,
              tone: 'border-indigo-700/45 bg-indigo-500/10',
            },
          ].map((box) => (
            <button
              key={box.filter}
              type="button"
              onClick={() => onJumpSpeed({ special: box.filter })}
              className={`text-left p-4 rounded-[6px] border transition hover:opacity-85 cursor-pointer space-y-1.5 ${box.tone}`}
            >
              <p className="font-editorial text-[32px] leading-none font-medium">{box.count} câu</p>
              <p className="font-body text-[13px] font-semibold leading-snug">{box.title}</p>
              <p className="font-body text-[11.5px] opacity-80">{box.desc}</p>
            </button>
          ))}
        </div>
      </section>

      {/* 10 Focus Topics Grid (T1–T10) with Cross-Links to Books */}
      <section className="sp-rule-solid pt-5 space-y-5">
        <div>
          <p className="sp-bracket opacity-80">[ 10 CHỦ ĐỀ TRỌNG TÂM · CHIA ĐỀU TRONG ĐỀ SÁT HẠCH ]</p>
          <h3 className="font-editorial text-[30px] sm:text-[36px] leading-tight mt-1">
            Luyện tập theo từng chuyên đề pháp lý
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topics.map((topic) => {
            const topicQs = questions.filter((q) => q.topicId === topic.id);
            const topicMastered = topicQs.filter((q) => masteredSet.has(q.id)).length;
            const topicWrong = topicQs.filter((q) => (progress.wrongCounts[q.id] ?? 0) > 0).length;
            const pct = topicQs.length ? Math.round((topicMastered / topicQs.length) * 100) : 0;

            return (
              <div
                key={topic.id}
                className="p-5 rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-tech text-[10px] uppercase tracking-wider opacity-70">
                        {topic.id} · {topicQs.length} CÂU HỎI
                      </span>
                      <h4 className="font-editorial text-[24px] leading-snug font-medium">
                        {topic.name}
                      </h4>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0 font-tech text-[10.5px]">
                      <span>{pct}% THUỘC</span>
                      {topicWrong > 0 && (
                        <span className="px-2 py-0.5 rounded bg-rose-700 text-white text-[9.5px]">
                          {topicWrong} CÂU SAI
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="font-body text-[13px] opacity-80 leading-relaxed">{topic.desc}</p>
                  <div className="w-full h-1.5 rounded-full bg-black/10 dark:bg-white/15 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-700 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-dotted border-[var(--sp-border-strong)] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onJumpSpeed({ topicId: topic.id, special: 'ALL' })}
                      className="font-tech text-[10.5px] uppercase px-2.5 py-1 rounded-full border border-[var(--sp-border-strong)] hover:bg-[var(--sp-fg)] hover:text-[var(--sp-bg)] transition cursor-pointer"
                    >
                      Học nhanh
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpPractice({ topicId: topic.id, special: 'ALL' })}
                      className="font-tech text-[10.5px] uppercase px-2.5 py-1 rounded-full border border-[var(--sp-border-strong)] hover:bg-[var(--sp-fg)] hover:text-[var(--sp-bg)] transition cursor-pointer"
                    >
                      Luyện tập
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onStartMockExam({
                          modeName: `Kiểm tra: ${topic.shortName}`,
                          count: Math.min(30, topicQs.length),
                          durationSec: Math.min(30, topicQs.length) * 60,
                          topicId: topic.id,
                          shuffleQuestions: true,
                          shuffleOptions: true,
                        })
                      }
                      className="font-tech text-[10.5px] uppercase px-2.5 py-1 rounded-full bg-[var(--sp-fg)] text-[var(--sp-bg)] hover:opacity-85 transition cursor-pointer inline-flex items-center gap-1"
                    >
                      <Play className="w-2.5 h-2.5 fill-current" />
                      <span>Thi thử</span>
                    </button>
                  </div>

                  <Link
                    to={`/book/${topic.relatedBookSlug}`}
                    className="font-tech text-[10px] uppercase underline underline-offset-4 opacity-75 hover:opacity-100"
                  >
                    Đọc sách liên quan ↗
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Mock Exam History */}
      <section className="sp-rule-solid pt-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="sp-bracket opacity-80">[ LỊCH SỬ CÁC LẦN THI THỬ GẦN ĐÂY ]</p>
            <h3 className="font-editorial text-[28px] leading-tight mt-1">
              Theo dõi phong độ qua từng đề sát hạch
            </h3>
          </div>
          {progress.examHistory.length > 0 && (
            <button type="button" onClick={onClearHistory} className="sp-pill text-[11px]">
              <Trash2 className="w-3.5 h-3.5" />
              <span>Xóa lịch sử thi</span>
            </button>
          )}
        </div>

        {progress.examHistory.length === 0 ? (
          <div className="p-6 rounded-[6px] border border-dotted border-[var(--sp-border-strong)] text-center space-y-2 opacity-80">
            <p className="font-body text-[14px]">
              Chưa có bài thi thử nào được lưu. Hãy làm ngay một đề chuẩn 60 câu hoặc đề nhanh 30
              câu để đánh giá trình độ!
            </p>
          </div>
        ) : (
          <div className="divide-y divide-dotted divide-[var(--sp-border-strong)] border-y border-[var(--sp-border-strong)]">
            {progress.examHistory.map((item) => (
              <div
                key={item.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 font-tech text-[10.5px] uppercase">
                    <span
                      className={`px-2 py-0.5 rounded font-semibold ${
                        item.passed
                          ? 'bg-emerald-900 text-emerald-100'
                          : 'bg-rose-800 text-rose-100'
                      }`}
                    >
                      {item.passed ? 'ĐẠT' : 'CHƯA ĐẠT'}
                    </span>
                    <span className="font-semibold">{item.modeName}</span>
                    <span className="opacity-65">· {new Date(item.date).toLocaleString('vi-VN')}</span>
                  </div>
                  <p className="font-body text-[13.5px] opacity-85">
                    Đúng <strong>{item.correct}/{item.total}</strong> câu · Điểm:{' '}
                    <strong>{item.score100}/100</strong> ({item.gradeLabel}) · Thời gian:{' '}
                    {formatDuration(item.durationSec)}
                  </p>
                </div>

                {item.wrongIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      onStartMockExam({
                        modeName: `Thi lại ${item.wrongIds.length} câu sai`,
                        count: item.wrongIds.length,
                        durationSec: item.wrongIds.length * 60,
                        specificIds: item.wrongIds,
                        shuffleQuestions: true,
                        shuffleOptions: true,
                      })
                    }
                    className="sp-pill text-[11px] shrink-0"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Thi lại {item.wrongIds.length} câu sai</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
