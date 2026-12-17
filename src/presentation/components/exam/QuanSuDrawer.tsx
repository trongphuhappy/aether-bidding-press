import React, { useEffect, useRef, useState } from 'react';
import { Flame, RotateCcw, Send, Sparkles, Target, X } from 'lucide-react';
import type { ExamBankQuestion, ExamSpecialFilter } from '@domain/entities/ExamBank';
import {
  SPECIAL_GROUPS,
  analyzeQuestionTactics,
  type TacticalQuestionAnalysis,
} from '@domain/services/examBankService';
import { normalizeVietnamese } from '@domain/services/searchService';

interface QuanSuDrawerProps {
  open: boolean;
  onToggle: () => void;
  questions: ExamBankQuestion[];
  contextQuestion: ExamBankQuestion | null;
  requestedQuestion: ExamBankQuestion | null;
  onConsumeRequestedQuestion: () => void;
  onOpenQuestionModal: (id: number) => void;
  onJumpSpeedFilter: (special: ExamSpecialFilter, query?: string) => void;
}

type ChatEntry =
  | { id: string; role: 'user'; text: string }
  | { id: string; role: 'bot'; kind: 'welcome' }
  | { id: string; role: 'bot'; kind: 'analysis'; data: TacticalQuestionAnalysis; prompt: string }
  | { id: string; role: 'bot'; kind: 'strategy'; code: string }
  | { id: string; role: 'bot'; kind: 'search'; query: string; matches: ExamBankQuestion[] }
  | { id: string; role: 'bot'; kind: 'notice'; text: string };

const STRATEGY_CHIPS = [
  { code: 'DEATH_WORDS', label: '9 Từ Tử Thần (94,2%)' },
  { code: 'GOLDEN_WORDS', label: '8 Từ Kim Cương' },
  { code: 'LONGEST_MYTH', label: 'Bẫy Câu Dài Nhất' },
  { code: 'ALL_ABOVE_RULE', label: 'Mẹo Tất Cả / Hai Ý' },
  { code: 'TRAP_16_LIST', label: '16 Bẫy Không Chọn D' },
  { code: 'NUMBER_RULE', label: 'Lụi Con Số' },
  { code: 'CRAM_30_MIN', label: 'Cấp Cứu 30 Phút' },
] as const;

export const QuanSuDrawer: React.FC<QuanSuDrawerProps> = ({
  open,
  onToggle,
  questions,
  contextQuestion,
  requestedQuestion,
  onConsumeRequestedQuestion,
  onOpenQuestionModal,
  onJumpSpeedFilter,
}) => {
  const [messages, setMessages] = useState<ChatEntry[]>([
    { id: 'welcome-0', role: 'bot', kind: 'welcome' },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const pushMessages = (...entries: ChatEntry[]) => {
    setMessages((prev) => [...prev, ...entries]);
  };

  const inspectQuestion = (q: ExamBankQuestion) => {
    const analysis = analyzeQuestionTactics(q);
    pushMessages(
      { id: `u-${Date.now()}`, role: 'user', text: `Soi chiến thuật & mẹo nhớ Câu #${q.id}` },
      {
        id: `b-${Date.now() + 1}`,
        role: 'bot',
        kind: 'analysis',
        data: analysis,
        prompt: q.question,
      },
    );
  };

  useEffect(() => {
    if (requestedQuestion) {
      inspectQuestion(requestedQuestion);
      onConsumeRequestedQuestion();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestedQuestion]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const triggerStrategy = (code: string, label: string) => {
    pushMessages(
      { id: `u-${Date.now()}`, role: 'user', text: label },
      { id: `b-${Date.now() + 1}`, role: 'bot', kind: 'strategy', code },
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;
    setInput('');

    const norm = normalizeVietnamese(raw);
    const idMatch = norm.match(/^(?:cau\s*|#)?(\d{1,3})$/);
    if (idMatch) {
      const qId = Number(idMatch[1]);
      const found = questions.find((item) => item.id === qId);
      if (found) {
        inspectQuestion(found);
      } else {
        pushMessages(
          { id: `u-${Date.now()}`, role: 'user', text: raw },
          {
            id: `b-${Date.now() + 1}`,
            role: 'bot',
            kind: 'notice',
            text: 'Bộ đề sát hạch có từ Câu 1 đến Câu 340. Hãy nhập số câu trong khoảng 1–340.',
          },
        );
      }
      return;
    }

    if (norm.includes('dai nhat') || norm.includes('cau dai')) {
      triggerStrategy('LONGEST_MYTH', raw);
      return;
    }
    if (norm.includes('tu than') || norm.includes('loai tru') || norm.includes('gach bo')) {
      triggerStrategy('DEATH_WORDS', raw);
      return;
    }
    if (norm.includes('kim cuong') || norm.includes('khoanh ngay')) {
      triggerStrategy('GOLDEN_WORDS', raw);
      return;
    }
    if (norm.includes('tat ca') || norm.includes('hai y') || norm.includes('a va b')) {
      triggerStrategy('ALL_ABOVE_RULE', raw);
      return;
    }
    if (norm.includes('con so') || norm.includes('han muc') || norm.includes('bao nhieu ngay')) {
      triggerStrategy('NUMBER_RULE', raw);
      return;
    }
    if (norm.includes('30 phut') || norm.includes('cap toc')) {
      triggerStrategy('CRAM_30_MIN', raw);
      return;
    }

    const matches = questions.filter((q) =>
      normalizeVietnamese(
        `${q.id} ${q.question} ${q.questionKeyword} ${q.answerKeyword} ${q.tip} ${q.options.A} ${q.options.B} ${q.options.C} ${q.options.D}`,
      ).includes(norm),
    );

    pushMessages(
      { id: `u-${Date.now()}`, role: 'user', text: raw },
      { id: `b-${Date.now() + 1}`, role: 'bot', kind: 'search', query: raw, matches },
    );
  };

  return (
    <>
      {/* Floating Editorial Trigger Pill above Bottom Bar */}
      <button
        type="button"
        onClick={onToggle}
        className="fixed bottom-14 right-4 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full px-4 py-2.5 bg-[#26222E] text-[#EFE6D0] hover:bg-[#1A1720] border border-white/20 shadow-2xl font-tech text-[11px] uppercase tracking-[0.06em] cursor-pointer transition"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#5BE3A8]" />
        <span>Quân Sư Lụi Chuẩn</span>
      </button>

      {/* Drawer Panel */}
      {open && (
        <aside
          aria-label="Quân Sư Đấu Thầu"
          className="fixed bottom-28 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[440px] max-h-[72vh] rounded-[8px] border border-white/20 bg-[#221F2A] text-[#EFE6D0] shadow-[0_28px_80px_rgba(0,0,0,0.62)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-white/15 flex items-center justify-between gap-2 bg-[#1A1721]">
            <div>
              <p className="font-tech text-[11px] uppercase tracking-wider text-[#5BE3A8] font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>QUÂN SƯ ĐẤU THẦU · 340 CÂU</span>
              </p>
              <p className="font-body text-[11.5px] opacity-75">
                {contextQuestion
                  ? `Đang mở: Câu #${contextQuestion.id}`
                  : 'Nhập số câu (VD: 115) hoặc từ khóa để soi'}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMessages([{ id: `w-${Date.now()}`, role: 'bot', kind: 'welcome' }])}
                title="Làm mới hội thoại"
                className="p-1.5 rounded hover:bg-white/10 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onToggle}
                title="Đóng Quân Sư"
                className="p-1.5 rounded hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Strategy Chips */}
          <div className="px-3.5 py-2.5 border-b border-white/12 flex flex-wrap gap-1.5 bg-black/15">
            {contextQuestion && (
              <button
                type="button"
                onClick={() => inspectQuestion(contextQuestion)}
                className="font-tech text-[10px] px-2.5 py-1 rounded-full bg-[#5BE3A8] text-[#1A1D24] font-semibold hover:opacity-90 cursor-pointer inline-flex items-center gap-1"
              >
                <Target className="w-3 h-3" />
                <span>Soi Câu #{contextQuestion.id}</span>
              </button>
            )}
            {STRATEGY_CHIPS.map((chip) => (
              <button
                key={chip.code}
                type="button"
                onClick={() => triggerStrategy(chip.code, chip.label)}
                className="font-tech text-[9.5px] px-2.5 py-1 rounded-full border border-white/20 hover:bg-white/12 transition cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Messages Stream */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto sp-thin-scroll p-4 space-y-3 text-[13px] leading-[1.6]"
          >
            {messages.map((msg) => {
              if (msg.role === 'user') {
                return (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[85%] px-3.5 py-2 rounded-[8px] bg-[#5BE3A8]/20 border border-[#5BE3A8]/35 text-[#E4FFF2] font-body">
                      {msg.text}
                    </div>
                  </div>
                );
              }

              if (msg.kind === 'welcome') {
                return (
                  <div key={msg.id} className="p-3.5 rounded-[8px] bg-white/7 border border-white/12 space-y-2">
                    <p>
                      Chào bạn! Tôi là <strong>Quân Sư Đấu Thầu</strong> — trợ lý phân tích xác suất
                      &amp; chiến thuật lụi chuẩn cho toàn bộ <strong>340 câu sát hạch</strong>.
                    </p>
                    <div className="p-2.5 rounded bg-rose-500/18 border border-rose-400/35 text-[12px]">
                      <strong>Cảnh báo số 1:</strong> Tuyệt đối KHÔNG chọn câu dài nhất mù quáng
                      (chỉ đúng <strong>23,8% = 81/340 câu</strong>, ở câu phủ định sai tới{' '}
                      <strong>87,5%</strong>)!
                    </div>
                    <p className="text-[12px] opacity-80">
                      Bấm các thẻ chiến thuật phía trên, hoặc gõ bất kỳ số câu (VD: <code>115</code>
                      ) / từ khóa (VD: <code>bảo lãnh</code>) bên dưới.
                    </p>
                  </div>
                );
              }

              if (msg.kind === 'notice') {
                return (
                  <div key={msg.id} className="p-3 rounded-[8px] bg-amber-500/15 border border-amber-400/30">
                    {msg.text}
                  </div>
                );
              }

              if (msg.kind === 'analysis') {
                const a = msg.data;
                return (
                  <div key={msg.id} className="p-3.5 rounded-[8px] bg-white/7 border border-white/15 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-tech text-[11px] font-semibold text-[#5BE3A8] uppercase">
                        MỔ XẺ CÂU #{a.questionId}
                      </span>
                      {a.isTrap && (
                        <span className="inline-flex items-center gap-1 font-tech text-[9.5px] px-2 py-0.5 rounded bg-rose-700 text-white">
                          <Flame className="w-2.5 h-2.5" />
                          <span>CÂU BẪY</span>
                        </span>
                      )}
                    </div>

                    <p className="text-[12px] opacity-80 italic">
                      “{msg.prompt.length > 125 ? `${msg.prompt.slice(0, 125)}...` : msg.prompt}”
                    </p>

                    {a.eliminatedNotes.length > 0 && (
                      <div className="p-2.5 rounded bg-rose-500/16 border border-rose-400/35 text-[12px] space-y-1">
                        <p className="font-semibold text-rose-200">Bước 1 · Loại trừ 94,2%:</p>
                        {a.eliminatedNotes.map((n, idx) => (
                          <p key={idx}>
                            – Gạch <strong>{n.letter}</strong>: {n.label}
                          </p>
                        ))}
                      </div>
                    )}

                    {a.goldenNotes.length > 0 && (
                      <div className="p-2.5 rounded bg-emerald-500/16 border border-emerald-400/35 text-[12px] space-y-1">
                        <p className="font-semibold text-emerald-200">Bước 2 · Từ khóa Kim Cương:</p>
                        {a.goldenNotes.map((n, idx) => (
                          <p key={idx}>
                            – Ưu tiên <strong>{n.letter}</strong>: {n.label}
                          </p>
                        ))}
                      </div>
                    )}

                    {a.groupAlert && (
                      <div
                        className={`p-2.5 rounded border text-[12px] ${
                          a.groupAlert.tone === 'success'
                            ? 'bg-emerald-500/16 border-emerald-400/35'
                            : 'bg-amber-500/16 border-amber-400/35'
                        }`}
                      >
                        {a.groupAlert.message}
                      </div>
                    )}

                    <div className="p-2.5 rounded bg-white/8 text-[12px]">{a.lengthNote.message}</div>

                    <div className="p-2.5 rounded bg-[#5BE3A8]/14 border border-[#5BE3A8]/35 text-[12px] space-y-1">
                      <p>
                        <strong>Chốt đáp án: [{a.correctLetter}]</strong> — {a.correctText}
                      </p>
                      {a.tip && (
                        <p className="opacity-90">
                          <strong>Mẹo 3s:</strong> {a.tip}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenQuestionModal(a.questionId)}
                      className="font-tech text-[10px] uppercase px-2.5 py-1 rounded border border-white/30 hover:bg-white/12 cursor-pointer"
                    >
                      Mở toàn văn Câu #{a.questionId} ↗
                    </button>
                  </div>
                );
              }

              if (msg.kind === 'search') {
                return (
                  <div key={msg.id} className="p-3.5 rounded-[8px] bg-white/7 border border-white/15 space-y-2">
                    <p>
                      Tìm thấy <strong>{msg.matches.length} câu hỏi</strong> khớp với “{msg.query}”:
                    </p>
                    {msg.matches.slice(0, 5).map((q) => (
                      <div
                        key={q.id}
                        className="p-2.5 rounded bg-black/25 border border-white/10 space-y-1 text-[12px]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-tech font-semibold text-[#5BE3A8]">
                            Câu #{q.id} (Đáp án {q.answer})
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => inspectQuestion(q)}
                              className="px-2 py-0.5 rounded border border-white/25 text-[10px] hover:bg-white/12 cursor-pointer"
                            >
                              Soi
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenQuestionModal(q.id)}
                              className="px-2 py-0.5 rounded border border-white/25 text-[10px] hover:bg-white/12 cursor-pointer"
                            >
                              Xem
                            </button>
                          </div>
                        </div>
                        <p className="opacity-85 line-clamp-2">{q.question}</p>
                      </div>
                    ))}
                    {msg.matches.length > 5 && (
                      <button
                        type="button"
                        onClick={() => {
                          onToggle();
                          onJumpSpeedFilter('ALL', msg.query);
                        }}
                        className="w-full py-1.5 rounded bg-[#5BE3A8] text-[#1A1D24] font-tech text-[10.5px] uppercase font-semibold cursor-pointer"
                      >
                        Xem toàn bộ {msg.matches.length} câu trong Học Siêu Tốc
                      </button>
                    )}
                  </div>
                );
              }

              // Strategy Explanations
              return (
                <div key={msg.id} className="p-3.5 rounded-[8px] bg-white/7 border border-white/15 space-y-2 text-[12.5px]">
                  {msg.code === 'DEATH_WORDS' && (
                    <>
                      <p className="font-semibold text-rose-200">
                        9 CỤM TỪ TỬ THẦN (SAI 94,2% — 113/120 PHƯƠNG ÁN)
                      </p>
                      <ul className="space-y-1 opacity-90">
                        <li>1. “Tổ chuyên gia” đứng riêng: SAI 100% (16/16)</li>
                        <li>2. “Bên mời thầu” đứng riêng: SAI 100% (8/8)</li>
                        <li>3. “Người có thẩm quyền” đứng 1 mình: SAI 90% (chỉ đúng Câu 151)</li>
                        <li>4. “Trong mọi trường hợp”: SAI 100% (6/6)</li>
                        <li>5. “Bắt buộc” (chỉ 1 đáp án có): SAI 100% (7/7)</li>
                        <li>6. “Chỉ được” (chỉ 1 đáp án có): SAI 100% (7/7)</li>
                        <li>7. “Mà không...” (chỉ 1 đáp án có): SAI 100% (6/6)</li>
                        <li>8. “Tiếp tục đánh giá” (chỉ 1 đáp án có): SAI 100% (8/8)</li>
                        <li>9. “Tất cả đều sai”: SAI 89%–100% (chỉ đúng Câu 296, 301, 314)</li>
                      </ul>
                    </>
                  )}
                  {msg.code === 'GOLDEN_WORDS' && (
                    <>
                      <p className="font-semibold text-emerald-200">
                        8 CỤM TỪ KIM CƯƠNG (ĐÚNG 75% – 100%)
                      </p>
                      <ul className="space-y-1 opacity-90">
                        <li>1. “...của dự án, gói thầu”: ĐÚNG 100% (4/4)</li>
                        <li>2. “Được tự quyết định / Có quyền quyết định”: ĐÚNG 100%</li>
                        <li>3. Con số “50%” (100%) · “70%” (67%)</li>
                        <li>4. “Có thể” (chỉ 1 đáp án có): ĐÚNG 81,8%</li>
                        <li>5. “Một trong các”: ĐÚNG 80%</li>
                        <li>6. “Trừ trường hợp...”: ĐÚNG 80%</li>
                        <li>7. “Trên cơ sở bảo đảm...”: ĐÚNG 71,4%</li>
                        <li>8. Hỏi chủ thể thẩm quyền → ưu tiên “Chủ đầu tư”!</li>
                      </ul>
                    </>
                  )}
                  {msg.code === 'LONGEST_MYTH' && (
                    <>
                      <p className="font-semibold text-amber-200">
                        BẪY CHỌN CÂU DÀI NHẤT: CHỈ ĐÚNG 23,8% (81/340 CÂU)!
                      </p>
                      <p>
                        Ở 24 câu phủ định (“KHÔNG phải / KHÔNG đúng / SAI”), phương án dài nhất sai
                        tới <strong>87,5%</strong>. Phân bổ đáp án thực tế: A (27,4%) &gt; B (25,3%)
                        &gt; C (24,1%) &gt; D (23,2%).
                      </p>
                    </>
                  )}
                  {msg.code === 'ALL_ABOVE_RULE' && (
                    <>
                      <p className="font-semibold text-[#5BE3A8]">
                        QUY TẮC 3 GIÂY XỬ LÝ “TẤT CẢ ĐỀU ĐÚNG” &amp; “HAI Ý ĐÚNG”
                      </p>
                      <p>
                        • Nếu A, B, C bổ sung nhau (không đá nhau) → Khoanh D (trúng 85%).
                        <br />• Nếu A, B, C mâu thuẫn nhau → Loại D &amp; B, chỉ chọn A hoặc C
                        (15/16 câu bẫy rơi vào A/C!).
                      </p>
                    </>
                  )}
                  {msg.code === 'TRAP_16_LIST' && (
                    <>
                      <p className="font-semibold text-rose-200">
                        16 CÂU BẪY CÓ “TẤT CẢ ĐỀU ĐÚNG” NHƯNG KHÔNG CHỌN D:
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {SPECIAL_GROUPS.TRAP_ALL_16.map((id) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onOpenQuestionModal(id)}
                            className="font-tech text-[10px] px-2 py-0.5 rounded border border-white/25 hover:bg-white/15 cursor-pointer"
                          >
                            #{id}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onToggle();
                          onJumpSpeedFilter('TRAP_ALL_16');
                        }}
                        className="mt-2 w-full py-1.5 rounded bg-rose-700 text-white font-tech text-[10.5px] uppercase cursor-pointer"
                      >
                        Mở lọc 16 câu này để học ngay
                      </button>
                    </>
                  )}
                  {msg.code === 'NUMBER_RULE' && (
                    <>
                      <p className="font-semibold text-emerald-200">MẸO LỤI CON SỐ KHI QUÊN BÀI:</p>
                      <ul className="space-y-1 opacity-90">
                        <li>• Ngày làm việc: Ưu tiên 03 hoặc 05 ngày làm việc.</li>
                        <li>• Ngày thường: Gạch “20 ngày”, ưu tiên 10 ngày hoặc 14 ngày.</li>
                        <li>• Số năm: Ưu tiên 03 năm hoặc 03–05 năm (trúng 65%).</li>
                        <li>• Tiền hạn mức: Dự toán = 500 triệu · Dự án = 1 tỷ / 2 tỷ.</li>
                      </ul>
                    </>
                  )}
                  {msg.code === 'CRAM_30_MIN' && (
                    <>
                      <p className="font-semibold text-[#5BE3A8]">LỘ TRÌNH 30 PHÚT CẤP CỨU:</p>
                      <p>
                        • Phút 1–10: Học 16 câu bẫy Không chọn D + 3 câu Đều sai (296, 301, 314).
                        <br />• Phút 11–25: Lọc 72 Câu Bẫy + bật “Chỉ hiện đáp án đúng”.
                        <br />• Phút 26–30: Nắm chắc 9 từ Tử Thần &amp; 8 từ Kim Cương!
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onToggle();
                          onJumpSpeedFilter('TRAP');
                        }}
                        className="mt-2 w-full py-1.5 rounded bg-[#5BE3A8] text-[#1A1D24] font-tech text-[10.5px] uppercase font-semibold cursor-pointer"
                      >
                        Bắt đầu ôn ngay 72 Câu Bẫy
                      </button>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-white/15 bg-[#1A1721] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Gõ số câu (115) hoặc từ khóa (bảo lãnh, cấm thầu)..."
              className="flex-1 bg-white/8 border border-white/15 rounded-full px-3.5 py-2 text-[12.5px] text-white placeholder:text-white/45 focus:outline-none focus:border-[#5BE3A8]"
            />
            <button
              type="submit"
              aria-label="Gửi câu hỏi cho Quân Sư"
              className="h-9 w-9 rounded-full bg-[#5BE3A8] text-[#1A1D24] flex items-center justify-center hover:opacity-90 cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
};
