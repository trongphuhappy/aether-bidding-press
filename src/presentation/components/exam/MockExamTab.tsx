import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flag,
  Flame,
  Lightbulb,
  Play,
  RotateCcw,
  Scale,
  Send,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import type {
  ExamBankProgress,
  ExamBankQuestion,
  ExamHistoryRecord,
  ExamTopic,
  MockExamConfig,
  OptionLetter,
  ShuffledOption,
} from '@domain/entities/ExamBank';
import {
  buildQuestionOptions,
  generateMockExamPaper,
  gradeMockExamAttempt,
} from '@domain/services/examBankService';
import { KeywordHighlight } from './KeywordHighlight';

interface MockExamTabProps {
  questions: ExamBankQuestion[];
  topics: ExamTopic[];
  topicsMap: Record<string, ExamTopic>;
  progress: ExamBankProgress;
  pendingConfig: MockExamConfig | null;
  onConsumePendingConfig: () => void;
  onRecordMockExamResult: (record: ExamHistoryRecord) => void;
  onInspectWithQuanSu: (question: ExamBankQuestion) => void;
  onActiveQuestionChange?: (question: ExamBankQuestion | null) => void;
}

type ReviewFilter = 'ALL' | 'WRONG' | 'CORRECT';

export const MockExamTab: React.FC<MockExamTabProps> = ({
  questions,
  topics,
  topicsMap,
  progress,
  pendingConfig,
  onConsumePendingConfig,
  onRecordMockExamResult,
  onInspectWithQuanSu,
  onActiveQuestionChange,
}) => {
  // Custom Builder State
  const [customCount, setCustomCount] = useState(60);
  const [customMinutes, setCustomMinutes] = useState(60);
  const [customTopic, setCustomTopic] = useState('ALL');
  const [customFrom, setCustomFrom] = useState(1);
  const [customTo, setCustomTo] = useState(340);
  const [customShuffleQ, setCustomShuffleQ] = useState(true);
  const [customShuffleOpt, setCustomShuffleOpt] = useState(true);

  // Active Exam Runtime State
  const [modeName, setModeName] = useState('');
  const [paper, setPaper] = useState<ExamBankQuestion[]>([]);
  const [optionMaps, setOptionMaps] = useState<Record<number, ShuffledOption[]>>({});
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, OptionLetter>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [durationSec, setDurationSec] = useState(3600);
  const [remainingSec, setRemainingSec] = useState(3600);
  const [startedAtMs, setStartedAtMs] = useState(0);
  const [active, setActive] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<ExamHistoryRecord | null>(null);
  const [confirmingSubmit, setConfirmingSubmit] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('ALL');

  const submitRef = useRef<() => void>(() => {});

  const startExam = useCallback(
    (config: MockExamConfig) => {
      const selected = generateMockExamPaper(questions, progress, config);
      if (selected.length === 0) return;

      const maps: Record<number, ShuffledOption[]> = {};
      for (const q of selected) {
        maps[q.id] = buildQuestionOptions(q, config.shuffleOptions);
      }

      setModeName(config.modeName);
      setPaper(selected);
      setOptionMaps(maps);
      setIndex(0);
      setAnswers({});
      setFlagged({});
      setDurationSec(config.durationSec);
      setRemainingSec(config.durationSec);
      setStartedAtMs(Date.now());
      setSubmittedRecord(null);
      setConfirmingSubmit(false);
      setReviewFilter('ALL');
      setActive(true);
      window.scrollTo({ top: 140, behavior: 'smooth' });
    },
    [progress, questions],
  );

  // Auto-launch if triggered from Overview / Topic card
  useEffect(() => {
    if (pendingConfig && questions.length > 0) {
      startExam(pendingConfig);
      onConsumePendingConfig();
    }
  }, [onConsumePendingConfig, pendingConfig, questions.length, startExam]);

  const currentQuestion = active && !submittedRecord ? paper[index] ?? null : null;

  useEffect(() => {
    onActiveQuestionChange?.(currentQuestion);
  }, [currentQuestion, onActiveQuestionChange]);

  const finalizeSubmit = useCallback(() => {
    if (!active || submittedRecord) return;
    const elapsedSec =
      durationSec > 0
        ? Math.max(1, durationSec - remainingSec)
        : Math.max(1, Math.round((Date.now() - startedAtMs) / 1000));
    const record = gradeMockExamAttempt(paper, answers, modeName, elapsedSec);
    setSubmittedRecord(record);
    setConfirmingSubmit(false);
    onRecordMockExamResult(record);
    window.scrollTo({ top: 140, behavior: 'smooth' });
  }, [
    active,
    answers,
    durationSec,
    modeName,
    onRecordMockExamResult,
    paper,
    remainingSec,
    startedAtMs,
    submittedRecord,
  ]);

  submitRef.current = finalizeSubmit;

  // Countdown Timer
  useEffect(() => {
    if (!active || submittedRecord || durationSec <= 0) return;
    const id = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          window.setTimeout(() => submitRef.current(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [active, durationSec, submittedRecord]);

  // Keyboard shortcuts during Active Exam
  useEffect(() => {
    if (!active || submittedRecord || !currentQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const optList = optionMaps[currentQuestion.id] ?? [];
      const keyMap: Record<string, number> = {
        a: 0,
        '1': 0,
        b: 1,
        '2': 1,
        c: 2,
        '3': 2,
        d: 3,
        '4': 3,
      };
      const k = e.key.toLowerCase();
      if (k in keyMap && optList[keyMap[k]]) {
        e.preventDefault();
        setAnswers((prev) => ({
          ...prev,
          [currentQuestion.id]: optList[keyMap[k]].origLetter,
        }));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setIndex((i) => Math.min(paper.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active, currentQuestion, optionMaps, paper.length, submittedRecord]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const answeredCount = Object.keys(answers).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;
  const wrongBankCount = Object.values(progress.wrongCounts).filter((c) => c > 0).length;

  const reviewItems = useMemo(() => {
    if (!submittedRecord) return [];
    return paper.filter((q) => {
      const isRight = answers[q.id] === q.answer;
      if (reviewFilter === 'WRONG') return !isRight;
      if (reviewFilter === 'CORRECT') return isRight;
      return true;
    });
  }, [answers, paper, reviewFilter, submittedRecord]);

  // =========================================================
  // VIEW 1: SETUP & CUSTOM EXAM BUILDER
  // =========================================================
  if (!active) {
    return (
      <div className="space-y-8">
        {/* 4 Preset Official Exam Modes */}
        <section className="space-y-4">
          <div>
            <p className="sp-bracket opacity-80">
              [ PHÒNG THI THỬ BẤM GIỜ — CHẤM THANG 100 CHUẨN THÔNG TƯ SÁT HẠCH ]
            </p>
            <h2 className="font-editorial text-[32px] sm:text-[40px] leading-tight mt-1">
              Chọn bộ đề thi thử sát hạch chứng chỉ đấu thầu
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                badge: 'CHUẨN SÁT HẠCH',
                title: 'Đề Chuẩn 60 Câu',
                meta: '60 câu · 60 phút · Đều 10 chủ đề',
                desc: 'Phân bổ tỷ lệ chuẩn trên toàn bộ 10 chuyên đề pháp luật, tự động xáo trộn câu hỏi và phương án.',
                icon: Award,
                config: {
                  modeName: 'Đề chuẩn sát hạch 60 câu',
                  count: 60,
                  durationSec: 60 * 60,
                  shuffleQuestions: true,
                  shuffleOptions: true,
                } as MockExamConfig,
              },
              {
                badge: 'CHỐNG SẬP BẪY',
                title: 'Đề 72 Câu Bẫy Dễ Sai',
                meta: '72 câu · 60 phút · Toàn bộ câu bẫy',
                desc: 'Tập trung 100% các câu hay nhầm hạn mức, mốc ngày làm việc và câu bẫy đáp án gộp.',
                icon: Flame,
                config: {
                  modeName: 'Đề 72 câu bẫy dễ sai nhất',
                  count: 72,
                  durationSec: 60 * 60,
                  onlyTraps: true,
                  shuffleQuestions: true,
                  shuffleOptions: true,
                } as MockExamConfig,
              },
              {
                badge: 'KIỂM TRA NHANH',
                title: 'Đề Tốc Chiến 30 Câu',
                meta: '30 câu · 30 phút · Ngẫu nhiên',
                desc: 'Luyện phản xạ nhanh trong giờ nghỉ trưa — kiểm tra độ nhớ từ khóa 3 giây.',
                icon: Clock,
                config: {
                  modeName: 'Đề kiểm tra nhanh 30 câu',
                  count: 30,
                  durationSec: 30 * 60,
                  shuffleQuestions: true,
                  shuffleOptions: true,
                } as MockExamConfig,
              },
              {
                badge: 'KHẮC PHỤC ĐIỂM YẾU',
                title: 'Đề Xoáy Sâu Câu Sai',
                meta: `Ưu tiên ${wrongBankCount} câu sai & chưa thuộc`,
                desc: 'Thuật toán ưu tiên gom câu bạn từng làm sai và câu chưa thuộc để vá triệt để lỗ hổng.',
                icon: Target,
                config: {
                  modeName: 'Đề xoáy sâu câu sai & chưa thuộc',
                  count: 40,
                  durationSec: 40 * 60,
                  prioritizeWeak: true,
                  shuffleQuestions: true,
                  shuffleOptions: true,
                } as MockExamConfig,
              },
            ].map((preset) => {
              const Icon = preset.icon;
              return (
                <div
                  key={preset.title}
                  className="p-5 rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-tech text-[9.5px] uppercase tracking-wider px-2 py-0.5 rounded border border-[var(--sp-border-strong)]">
                        {preset.badge}
                      </span>
                      <Icon className="w-4 h-4 opacity-70" />
                    </div>
                    <h3 className="font-editorial text-[26px] leading-tight font-medium">
                      {preset.title}
                    </h3>
                    <p className="font-tech text-[10.5px] uppercase opacity-75">{preset.meta}</p>
                    <p className="font-body text-[13px] opacity-85 leading-relaxed">{preset.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startExam(preset.config)}
                    className="sp-pill sp-pill-primary w-full text-[11px]"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Bắt đầu làm đề này</span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Custom Exam Builder */}
        <section className="rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-6 space-y-5">
          <div>
            <p className="sp-bracket opacity-80">[ TỰ TẠO ĐỀ KIỂM TRA TÙY CHỈNH ]</p>
            <h3 className="font-editorial text-[28px] leading-tight mt-1">
              Tùy biến số câu, thời gian, chủ đề và khoảng số câu hỏi
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            <label className="space-y-1.5">
              <span className="font-tech text-[10px] uppercase opacity-75 block">SỐ LƯỢNG CÂU</span>
              <select
                value={customCount}
                onChange={(e) => setCustomCount(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-[6px] border border-[var(--sp-border-strong)] bg-[var(--sp-bg)] text-[var(--sp-fg)] font-body text-[13px]"
              >
                <option value={20}>20 câu</option>
                <option value={30}>30 câu</option>
                <option value={50}>50 câu</option>
                <option value={60}>60 câu (Chuẩn thi)</option>
                <option value={100}>100 câu</option>
                <option value={340}>340 câu (Toàn bộ)</option>
              </select>
            </label>

            <label className="space-y-1.5">
              <span className="font-tech text-[10px] uppercase opacity-75 block">THỜI GIAN</span>
              <select
                value={customMinutes}
                onChange={(e) => setCustomMinutes(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-[6px] border border-[var(--sp-border-strong)] bg-[var(--sp-bg)] text-[var(--sp-fg)] font-body text-[13px]"
              >
                <option value={15}>15 phút</option>
                <option value={30}>30 phút</option>
                <option value={45}>45 phút</option>
                <option value={60}>60 phút</option>
                <option value={90}>90 phút (Quy chế)</option>
                <option value={0}>Không giới hạn</option>
              </select>
            </label>

            <label className="space-y-1.5">
              <span className="font-tech text-[10px] uppercase opacity-75 block">CHỦ ĐỀ</span>
              <select
                value={customTopic}
                onChange={(e) => setCustomTopic(e.target.value)}
                className="w-full px-3 py-2 rounded-[6px] border border-[var(--sp-border-strong)] bg-[var(--sp-bg)] text-[var(--sp-fg)] font-body text-[13px]"
              >
                <option value="ALL">Tất cả 10 chủ đề</option>
                {topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.shortName}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5">
              <span className="font-tech text-[10px] uppercase opacity-75 block">TỪ CÂU #</span>
              <input
                type="number"
                min={1}
                max={340}
                value={customFrom}
                onChange={(e) => setCustomFrom(Math.max(1, Math.min(340, Number(e.target.value))))}
                className="w-full px-3 py-2 rounded-[6px] border border-[var(--sp-border-strong)] bg-transparent font-tech text-[13px]"
              />
            </label>

            <label className="space-y-1.5">
              <span className="font-tech text-[10px] uppercase opacity-75 block">ĐẾN CÂU #</span>
              <input
                type="number"
                min={1}
                max={340}
                value={customTo}
                onChange={(e) => setCustomTo(Math.max(1, Math.min(340, Number(e.target.value))))}
                className="w-full px-3 py-2 rounded-[6px] border border-[var(--sp-border-strong)] bg-transparent font-tech text-[13px]"
              />
            </label>
          </div>

          <div className="pt-3 border-t border-dotted border-[var(--sp-border-strong)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 font-body text-[13.5px]">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={customShuffleQ}
                  onChange={(e) => setCustomShuffleQ(e.target.checked)}
                />
                <span>Xáo trộn câu hỏi</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={customShuffleOpt}
                  onChange={(e) => setCustomShuffleOpt(e.target.checked)}
                />
                <span>Xáo trộn phương án A–D (tự giữ nguyên câu gộp)</span>
              </label>
            </div>

            <button
              type="button"
              onClick={() =>
                startExam({
                  modeName: `Đề tùy chỉnh ${customCount} câu`,
                  count: customCount,
                  durationSec: customMinutes * 60,
                  topicId: customTopic,
                  fromId: Math.min(customFrom, customTo),
                  toId: Math.max(customFrom, customTo),
                  shuffleQuestions: customShuffleQ,
                  shuffleOptions: customShuffleOpt,
                })
              }
              className="sp-pill sp-pill-primary"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Tạo &amp; Vào phòng thi</span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  // =========================================================
  // VIEW 2: POST-EXAM GRADED RESULTS & REVIEW
  // =========================================================
  if (submittedRecord) {
    return (
      <div className="space-y-8">
        <div className="rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 font-tech text-[11px] uppercase">
                <span
                  className={`px-3 py-1 rounded font-semibold ${
                    submittedRecord.passed
                      ? 'bg-emerald-900 text-emerald-100'
                      : 'bg-rose-800 text-rose-100'
                  }`}
                >
                  {submittedRecord.passed ? '✓ ĐẠT YÊU CẦU SÁT HẠCH' : '✕ CHƯA ĐẠT YÊU CẦU'}
                </span>
                <span className="opacity-75">{submittedRecord.modeName}</span>
              </div>
              <h2 className="font-editorial text-[36px] sm:text-[46px] leading-none">
                {submittedRecord.score100} / 100 điểm
              </h2>
              <p className="font-body text-[14.5px] opacity-88">
                {submittedRecord.gradeLabel} · Trả lời đúng{' '}
                <strong>
                  {submittedRecord.correct}/{submittedRecord.total}
                </strong>{' '}
                câu · Thời gian làm bài: {formatTimer(submittedRecord.durationSec)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {submittedRecord.wrongIds.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    startExam({
                      modeName: `Thi lại ${submittedRecord.wrongIds.length} câu vừa sai`,
                      count: submittedRecord.wrongIds.length,
                      durationSec: submittedRecord.wrongIds.length * 60,
                      specificIds: submittedRecord.wrongIds,
                      shuffleQuestions: true,
                      shuffleOptions: true,
                    })
                  }
                  className="sp-pill sp-pill-primary text-[11px]"
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>Thi lại ngay {submittedRecord.wrongIds.length} câu vừa sai</span>
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  startExam({
                    modeName: 'Đề chuẩn sát hạch 60 câu',
                    count: 60,
                    durationSec: 60 * 60,
                    shuffleQuestions: true,
                    shuffleOptions: true,
                  })
                }
                className="sp-pill text-[11px]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Làm đề 60 câu mới</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActive(false);
                  setSubmittedRecord(null);
                }}
                className="sp-pill text-[11px]"
              >
                ← Chọn đề khác
              </button>
            </div>
          </div>

          {/* Review Filter Tabs */}
          <div className="pt-4 border-t border-dotted border-[var(--sp-border-strong)] flex flex-wrap items-center gap-2">
            {(
              [
                ['ALL', `Tất cả (${paper.length})`],
                ['WRONG', `Câu sai / Chưa làm (${submittedRecord.wrongIds.length})`],
                ['CORRECT', `Câu đúng (${submittedRecord.correct})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setReviewFilter(key)}
                className={`sp-pill text-[11px] ${reviewFilter === key ? 'sp-pill-primary' : ''}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Review Question Cards */}
        <div className="space-y-4">
          {reviewItems.map((q) => {
            const chosen = answers[q.id];
            const isRight = chosen === q.answer;
            const opts = optionMaps[q.id] ?? buildQuestionOptions(q, false);

            return (
              <article
                key={q.id}
                className="rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 font-tech text-[10.5px] uppercase">
                    <span className="px-2.5 py-0.5 rounded bg-[var(--sp-fg)] text-[var(--sp-bg)] font-semibold">
                      CÂU #{q.id}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-white ${
                        isRight ? 'bg-emerald-800' : 'bg-rose-700'
                      }`}
                    >
                      {isRight ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" />
                          <span>ĐÚNG</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3 h-3" />
                          <span>{chosen ? `BẠN CHỌN ${chosen}` : 'BỎ TRỐNG'} · ĐÁP ÁN {q.answer}</span>
                        </>
                      )}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectWithQuanSu(q)}
                    className="font-tech text-[10px] uppercase px-2.5 py-1 rounded-full border border-[var(--sp-border-strong)] hover:bg-[var(--sp-fg)] hover:text-[var(--sp-bg)] transition cursor-pointer inline-flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Quân Sư soi</span>
                  </button>
                </div>

                <h3 className="font-body text-[15.5px] font-medium leading-[1.6]">
                  <KeywordHighlight text={q.question} keyword={q.questionKeyword} tone="question" />
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {opts.map((opt) => {
                    const rightOpt = opt.origLetter === q.answer;
                    const pickedOpt = chosen === opt.origLetter;
                    return (
                      <div
                        key={opt.displayLetter}
                        className={`p-3 rounded-[5px] border text-[13.5px] flex items-start gap-2.5 ${
                          rightOpt
                            ? 'border-emerald-700 bg-emerald-500/14 font-medium'
                            : pickedOpt
                              ? 'border-rose-700 bg-rose-500/14'
                              : 'border-[var(--sp-border)] opacity-75'
                        }`}
                      >
                        <span className="font-tech text-[10.5px] font-semibold mt-0.5">
                          [{opt.displayLetter}]
                        </span>
                        <span>{opt.text}</span>
                      </div>
                    );
                  })}
                </div>

                {q.tip && (
                  <div className="p-3.5 rounded-[5px] border border-amber-700/35 bg-amber-500/10 text-[13px] space-y-1">
                    <p className="font-tech text-[10px] uppercase font-semibold flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5" />
                      <span>MẸO NHỚ 3 GIÂY</span>
                    </p>
                    <p className="font-body">{q.tip}</p>
                  </div>
                )}

                {q.explanation && (
                  <p className="font-body text-[13px] leading-[1.65] opacity-85 border-l-2 border-[var(--sp-border-strong)] pl-3">
                    {q.explanation}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================
  // VIEW 3: ACTIVE TIMED MOCK EXAM ROOM
  // =========================================================
  const q = paper[index];
  if (!q) return null;
  const opts = optionMaps[q.id] ?? [];
  const selectedOrig = answers[q.id];
  const isFlagged = Boolean(flagged[q.id]);
  const lowTime = durationSec > 0 && remainingSec < 300;
  const unansweredCount = paper.length - answeredCount;

  return (
    <div className="space-y-5">
      {/* Exam Sticky Top Status Bar */}
      <div className="rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 font-tech text-[11.5px] uppercase">
          <span className="font-semibold">{modeName}</span>
          <span className="opacity-35">|</span>
          <span>
            ĐÃ TRẢ LỜI: <strong>{answeredCount}/{paper.length}</strong>
          </span>
          <span className="opacity-35">|</span>
          <span>ĐẶT CỜ: {flaggedCount}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {durationSec > 0 && (
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-tech text-[12px] font-semibold border ${
                lowTime
                  ? 'bg-rose-700 text-white border-rose-700 animate-pulse'
                  : 'border-[var(--sp-border-strong)]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{formatTimer(remainingSec)}</span>
            </span>
          )}

          <button
            type="button"
            onClick={() => {
              if (unansweredCount > 0) setConfirmingSubmit(true);
              else finalizeSubmit();
            }}
            className="sp-pill sp-pill-primary text-[11px]"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Nộp bài &amp; Chấm điểm</span>
          </button>

          <button
            type="button"
            onClick={() => setActive(false)}
            className="sp-pill text-[11px]"
          >
            Thoát đề
          </button>
        </div>
      </div>

      {/* Inline Submit Confirmation if Unanswered Questions Remain */}
      {confirmingSubmit && (
        <div className="p-4 rounded-[8px] border border-amber-700/50 bg-amber-500/15 flex flex-wrap items-center justify-between gap-3">
          <p className="font-body text-[14px]">
            Bạn còn <strong>{unansweredCount} câu chưa chọn đáp án</strong>. Bạn có chắc muốn nộp
            bài và chấm điểm ngay bây giờ không?
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmingSubmit(false)}
              className="sp-pill text-[11px]"
            >
              Tiếp tục làm bài
            </button>
            <button
              type="button"
              onClick={finalizeSubmit}
              className="sp-pill sp-pill-primary text-[11px]"
            >
              Xác nhận nộp bài
            </button>
          </div>
        </div>
      )}

      {/* 2-Column Exam Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question Card */}
        <div className="lg:col-span-8 rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--sp-border)]">
            <div className="flex flex-wrap items-center gap-2 font-tech text-[11px] uppercase">
              <span className="px-2.5 py-0.5 rounded bg-[var(--sp-fg)] text-[var(--sp-bg)] font-semibold">
                CÂU {index + 1} / {paper.length}
              </span>
              <span className="opacity-70">(MÃ #{q.id})</span>
              {topicsMap[q.topicId] && (
                <span className="px-2 py-0.5 rounded border border-[var(--sp-border)] text-[10px]">
                  {topicsMap[q.topicId].shortName}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
              className={`inline-flex items-center gap-1.5 font-tech text-[10.5px] uppercase px-3 py-1 rounded-full border transition cursor-pointer ${
                isFlagged
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'border-[var(--sp-border)] hover:border-[var(--sp-fg)]'
              }`}
            >
              <Flag className="w-3 h-3" />
              <span>{isFlagged ? 'Đã đặt cờ' : 'Đặt cờ xem lại'}</span>
            </button>
          </div>

          <h3 className="font-body text-[16.5px] font-medium leading-[1.62]">{q.question}</h3>

          <div className="space-y-2.5">
            {opts.map((opt) => {
              const isPicked = selectedOrig === opt.origLetter;
              return (
                <button
                  key={opt.displayLetter}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.origLetter }))}
                  className={`w-full text-left p-4 rounded-[6px] border transition flex items-start gap-3 font-body text-[14px] leading-[1.58] cursor-pointer ${
                    isPicked
                      ? 'border-[var(--sp-fg)] bg-[var(--sp-fg)] text-[var(--sp-bg)]'
                      : 'border-[var(--sp-border-strong)] hover:bg-black/5 dark:hover:bg-white/8'
                  }`}
                >
                  <span className="font-tech text-[11px] font-semibold mt-0.5 shrink-0">
                    [{opt.displayLetter}]
                  </span>
                  <span>{opt.text}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-dotted border-[var(--sp-border-strong)] flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={index <= 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              className="sp-pill text-[11px] disabled:opacity-35"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Câu trước</span>
            </button>
            <span className="hidden sm:inline font-tech text-[10px] opacity-60">
              PHÍM A/B/C/D · MŨI TÊN ← / →
            </span>
            <button
              type="button"
              disabled={index >= paper.length - 1}
              onClick={() => setIndex((i) => Math.min(paper.length - 1, i + 1))}
              className="sp-pill sp-pill-primary text-[11px] disabled:opacity-35"
            >
              <span>Câu sau</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Exam Question Grid Navigator */}
        <aside className="lg:col-span-4 rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between font-tech text-[11px] uppercase">
            <span>[ PHIẾU TRẢ LỜI ({answeredCount}/{paper.length}) ]</span>
            <Scale className="w-3.5 h-3.5 opacity-65" />
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-6 gap-1.5 max-h-[380px] overflow-y-auto sp-thin-scroll pr-1">
            {paper.map((item, idx) => {
              const isDone = Boolean(answers[item.id]);
              const isFl = Boolean(flagged[item.id]);
              const isCur = idx === index;
              let cls = 'border-[var(--sp-border)] hover:border-[var(--sp-fg)]';
              if (isFl) cls = 'bg-amber-500 text-white border-amber-500';
              else if (isDone) cls = 'bg-[var(--sp-fg)] text-[var(--sp-bg)] border-[var(--sp-fg)]';
              if (isCur) cls += ' ring-2 ring-emerald-600 font-bold';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  className={`h-8 rounded-[4px] border font-tech text-[11px] transition cursor-pointer ${cls}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-dotted border-[var(--sp-border)] flex flex-wrap items-center gap-3 font-tech text-[10px] uppercase opacity-75">
            <span>■ Đã làm</span>
            <span className="text-amber-600">■ Đặt cờ</span>
            <span>□ Chưa làm</span>
          </div>
        </aside>
      </div>
    </div>
  );
};
