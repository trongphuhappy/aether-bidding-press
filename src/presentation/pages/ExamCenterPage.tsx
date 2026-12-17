import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Layers,
  LayoutDashboard,
  Lightbulb,
  RotateCcw,
  Search,
  Star,
  Target,
  XCircle,
  Zap,
} from 'lucide-react';
import { useAppContainer } from '@application/context/AppContainerContext';
import { useExamBank } from '@application/context/ExamBankContext';
import type {
  ExamBankQuestion,
  ExamSpecialFilter,
  MockExamConfig,
} from '@domain/entities/ExamBank';
import { EditorialChrome } from '../components/chrome/EditorialChrome';
import { QuizEngine } from '../components/learning/QuizEngine';
import { ExamOverviewTab } from '../components/exam/ExamOverviewTab';
import { ExamTipsTab } from '../components/exam/ExamTipsTab';
import { SpeedStudyTab } from '../components/exam/SpeedStudyTab';
import { FlashcardTab } from '../components/exam/FlashcardTab';
import { PracticeTab } from '../components/exam/PracticeTab';
import { MockExamTab } from '../components/exam/MockExamTab';
import { QuestionInspectorModal } from '../components/exam/QuestionInspectorModal';
import { QuanSuDrawer } from '../components/exam/QuanSuDrawer';

type ExamStudioTab =
  | 'overview'
  | 'tips'
  | 'speed'
  | 'flashcard'
  | 'practice'
  | 'mock-exam'
  | 'law-2027';

export const ExamCenterPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { books, progress: bookProgress, saveQuizAttempt } = useAppContainer();
  const {
    questions,
    topics,
    topicsMap,
    masterTips,
    progress,
    isLoaded,
    ensureLoaded,
    toggleMastered,
    markLearning,
    toggleBookmarked,
    recordAnswerOutcome,
    recordMockExamResult,
    clearExamHistory,
    resetExamProgress,
  } = useExamBank();

  const [activeTab, setActiveTab] = useState<ExamStudioTab>('overview');
  const [globalQuery, setGlobalQuery] = useState('');

  // Shared cross-tab jump filters
  const [speedTopic, setSpeedTopic] = useState('ALL');
  const [speedSpecial, setSpeedSpecial] = useState<ExamSpecialFilter>('ALL');
  const [speedQuery, setSpeedQuery] = useState('');

  const [practiceTopic, setPracticeTopic] = useState('ALL');
  const [practiceSpecial, setPracticeSpecial] = useState<ExamSpecialFilter>('ALL');

  const [pendingExamConfig, setPendingExamConfig] = useState<MockExamConfig | null>(null);
  const [inspectedQuestionId, setInspectedQuestionId] = useState<number | null>(null);
  const [quanSuOpen, setQuanSuOpen] = useState(false);
  const [contextQuestion, setContextQuestion] = useState<ExamBankQuestion | null>(null);
  const [quanSuRequestedQ, setQuanSuRequestedQ] = useState<ExamBankQuestion | null>(null);

  // Law 60/2026 Supplement selector
  const [selectedBookId, setSelectedBookId] = useState<string>('all');

  useEffect(() => {
    void ensureLoaded();
  }, [ensureLoaded]);

  // Honor URL deep-links from Book pages (e.g. /bai-tap?tab=speed&topic=T2)
  useEffect(() => {
    const tabParam = searchParams.get('tab') as ExamStudioTab | null;
    const topicParam = searchParams.get('topic');
    if (topicParam) {
      setSpeedTopic(topicParam);
      setPracticeTopic(topicParam);
    }
    if (
      tabParam &&
      ['overview', 'tips', 'speed', 'flashcard', 'practice', 'mock-exam', 'law-2027'].includes(
        tabParam,
      )
    ) {
      setActiveTab(tabParam);
    } else if (topicParam) {
      setActiveTab('practice');
    }
  }, [searchParams]);

  const wrongCount = useMemo(
    () => Object.values(progress.wrongCounts).filter((c) => c > 0).length,
    [progress.wrongCounts],
  );
  const trapCount = useMemo(() => questions.filter((q) => q.isTrap).length, [questions]);

  const inspectedQuestion = useMemo(
    () => (inspectedQuestionId ? questions.find((q) => q.id === inspectedQuestionId) ?? null : null),
    [inspectedQuestionId, questions],
  );

  const law2027Questions = useMemo(() => {
    if (selectedBookId === 'all') return books.flatMap((b) => b.quizQuestions);
    return books.find((b) => b.id === selectedBookId)?.quizQuestions ?? [];
  }, [books, selectedBookId]);

  const handleGlobalSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSpeedTopic('ALL');
    setSpeedSpecial('ALL');
    setSpeedQuery(globalQuery.trim());
    setActiveTab('speed');
  };

  const openQuanSuForQuestion = (q: ExamBankQuestion) => {
    setContextQuestion(q);
    setQuanSuRequestedQ(q);
    setQuanSuOpen(true);
  };

  const tabs: Array<{ id: ExamStudioTab; label: string; badge?: string; icon: React.FC<{ className?: string }> }> = [
    { id: 'overview', label: 'Tổng Quan', icon: LayoutDashboard },
    { id: 'tips', label: 'Bí Kíp & Lụi Chuẩn', badge: '7 BẢNG', icon: Lightbulb },
    { id: 'speed', label: 'Học Siêu Tốc 340', icon: Zap },
    { id: 'flashcard', label: 'Thẻ Lật 3D', icon: Layers },
    { id: 'practice', label: 'Luyện Từng Câu', icon: Target },
    { id: 'mock-exam', label: 'Phòng Thi Thử', badge: '60 PHÚT', icon: Award },
    { id: 'law-2027', label: 'Bổ Sung Luật 60/2026', badge: '30 CÂU', icon: BookOpen },
  ];

  return (
    <EditorialChrome currentBookTitle="Phân hệ Bài tập Kiểm tra 340+" currentBookVolume="SÁT HẠCH">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 space-y-8">
        {/* Top Studio Masthead & Global Quick Bar */}
        <header className="sp-rule-solid pt-4 space-y-5">
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5">
            <div className="space-y-2">
              <p className="sp-bracket opacity-80">
                [ PHÂN HỆ BÀI TẬP KIỂM TRA · NGÂN HÀNG 340 CÂU SÁT HẠCH + 30 CÂU LUẬT 60/2026 ]
              </p>
              <h1 className="font-editorial text-[38px] sm:text-[48px] leading-[1.04]">
                Trung Tâm Ôn Luyện &amp; Thi Thử Chứng Chỉ Đấu Thầu
              </h1>
            </div>

            {/* Instant Search + Clickable Global Progress Counters */}
            <div className="flex flex-wrap items-center gap-2">
              <form onSubmit={handleGlobalSearchSubmit} className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-55" />
                <input
                  type="text"
                  value={globalQuery}
                  onChange={(e) => setGlobalQuery(e.target.value)}
                  placeholder="Tìm nhanh: 115, bảo lãnh, 500tr..."
                  className="w-full pl-9 pr-3 py-1.5 rounded-full border border-[var(--sp-border-strong)] bg-transparent font-body text-[12.5px] focus:outline-none"
                />
              </form>

              <button
                type="button"
                onClick={() => {
                  setSpeedTopic('ALL');
                  setSpeedSpecial('MASTERED');
                  setSpeedQuery('');
                  setActiveTab('speed');
                }}
                className="font-tech text-[10.5px] uppercase px-2.5 py-1.5 rounded-full border border-emerald-700/45 bg-emerald-500/10 inline-flex items-center gap-1 cursor-pointer"
              >
                <CheckCircle2 className="w-3 h-3" />
                <span>Thuộc: {progress.masteredIds.length}/340</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSpeedTopic('ALL');
                  setSpeedSpecial('TRAP');
                  setSpeedQuery('');
                  setActiveTab('speed');
                }}
                className="font-tech text-[10.5px] uppercase px-2.5 py-1.5 rounded-full border border-rose-700/45 bg-rose-500/10 inline-flex items-center gap-1 cursor-pointer"
              >
                <Flame className="w-3 h-3" />
                <span>{trapCount || 72} Bẫy</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPracticeTopic('ALL');
                  setPracticeSpecial('WRONG');
                  setActiveTab('practice');
                }}
                className="font-tech text-[10.5px] uppercase px-2.5 py-1.5 rounded-full border border-amber-700/45 bg-amber-500/10 inline-flex items-center gap-1 cursor-pointer"
              >
                <XCircle className="w-3 h-3" />
                <span>Sai: {wrongCount}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSpeedTopic('ALL');
                  setSpeedSpecial('BOOKMARKED');
                  setSpeedQuery('');
                  setActiveTab('speed');
                }}
                className="font-tech text-[10.5px] uppercase px-2.5 py-1.5 rounded-full border border-[var(--sp-border-strong)] inline-flex items-center gap-1 cursor-pointer"
              >
                <Star className="w-3 h-3" />
                <span>Lưu: {progress.bookmarkedIds.length}</span>
              </button>

              <button
                type="button"
                onClick={resetExamProgress}
                title="Đặt lại toàn bộ tiến độ 340 câu"
                className="p-1.5 rounded-full border border-[var(--sp-border)] opacity-75 hover:opacity-100 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 7-Tab Editorial Studio Navigation */}
          <nav
            aria-label="Chế độ ôn luyện bài tập"
            className="flex flex-wrap items-center gap-2 pb-1 pt-2 border-t border-dotted border-[var(--sp-border-strong)]"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 border font-tech text-[10.5px] uppercase tracking-[0.04em] transition cursor-pointer ${
                    active
                      ? 'bg-[var(--sp-fg)] text-[var(--sp-bg)] border-[var(--sp-fg)] font-semibold'
                      : 'border-[var(--sp-border-strong)] hover:bg-black/5 dark:hover:bg-white/8'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded-full ${
                        active ? 'bg-white/20 text-inherit' : 'bg-black/10 dark:bg-white/15'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </header>

        {/* Loading State for Lazy-Loaded 340-Question Chunk */}
        {!isLoaded && activeTab !== 'law-2027' ? (
          <div className="p-16 text-center rounded-[8px] border border-dotted border-[var(--sp-border-strong)] font-tech text-[12px] uppercase tracking-wider opacity-75">
            Đang tải ngân hàng 340 câu hỏi sát hạch &amp; 7 bảng bí kíp...
          </div>
        ) : (
          <>
            {activeTab === 'overview' && (
              <ExamOverviewTab
                questions={questions}
                topics={topics}
                progress={progress}
                onJumpSpeed={({ topicId = 'ALL', special = 'ALL' }) => {
                  setSpeedTopic(topicId);
                  setSpeedSpecial(special);
                  setSpeedQuery('');
                  setActiveTab('speed');
                }}
                onJumpPractice={({ topicId = 'ALL', special = 'ALL' }) => {
                  setPracticeTopic(topicId);
                  setPracticeSpecial(special);
                  setActiveTab('practice');
                }}
                onJumpTips={() => setActiveTab('tips')}
                onStartMockExam={(config) => {
                  setPendingExamConfig(config);
                  setActiveTab('mock-exam');
                }}
                onClearHistory={clearExamHistory}
              />
            )}

            {activeTab === 'tips' && (
              <ExamTipsTab
                masterTips={masterTips}
                onInspectQuestionId={(id) => setInspectedQuestionId(id)}
                onOpenQuanSu={() => setQuanSuOpen(true)}
              />
            )}

            {activeTab === 'speed' && (
              <SpeedStudyTab
                questions={questions}
                topics={topics}
                topicsMap={topicsMap}
                progress={progress}
                initialTopicId={speedTopic}
                initialSpecial={speedSpecial}
                initialQuery={speedQuery}
                onToggleMastered={toggleMastered}
                onMarkLearning={markLearning}
                onToggleBookmarked={toggleBookmarked}
                onInspectWithQuanSu={openQuanSuForQuestion}
              />
            )}

            {activeTab === 'flashcard' && (
              <FlashcardTab
                questions={questions}
                topics={topics}
                topicsMap={topicsMap}
                progress={progress}
                onToggleMastered={toggleMastered}
                onMarkLearning={markLearning}
                onToggleBookmarked={toggleBookmarked}
                onInspectWithQuanSu={openQuanSuForQuestion}
                onActiveQuestionChange={setContextQuestion}
              />
            )}

            {activeTab === 'practice' && (
              <PracticeTab
                questions={questions}
                topics={topics}
                topicsMap={topicsMap}
                progress={progress}
                initialTopicId={practiceTopic}
                initialSpecial={practiceSpecial}
                onToggleMastered={toggleMastered}
                onToggleBookmarked={toggleBookmarked}
                onRecordAnswerOutcome={recordAnswerOutcome}
                onInspectWithQuanSu={openQuanSuForQuestion}
                onActiveQuestionChange={setContextQuestion}
              />
            )}

            {activeTab === 'mock-exam' && (
              <MockExamTab
                questions={questions}
                topics={topics}
                topicsMap={topicsMap}
                progress={progress}
                pendingConfig={pendingExamConfig}
                onConsumePendingConfig={() => setPendingExamConfig(null)}
                onRecordMockExamResult={recordMockExamResult}
                onInspectWithQuanSu={openQuanSuForQuestion}
                onActiveQuestionChange={setContextQuestion}
              />
            )}

            {activeTab === 'law-2027' && (
              <div className="space-y-6">
                <div className="rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] p-5 space-y-3">
                  <p className="sp-bracket opacity-80">
                    [ BỘ CÂU HỎI CẬP NHẬT CHUYÊN SÂU · LUẬT 60/2026/QH16 (HIỆU LỰC 01/03/2027) ]
                  </p>
                  <p className="font-body text-[14px] opacity-85">
                    30 câu hỏi tình huống cập nhật theo lộ trình mới nhất của 06 Tập sách Đấu Thầu
                    Press (xếp hạng kỹ thuật trước, trạm y tế xã 01/07/2027, AI giám sát, Thông tư
                    79/2025/TT-BTC).
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedBookId('all')}
                      className={`sp-pill text-[11px] ${selectedBookId === 'all' ? 'sp-pill-primary' : ''}`}
                    >
                      Đề tổng hợp 30 câu
                    </button>
                    {books.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setSelectedBookId(b.id)}
                        className={`sp-pill text-[11px] ${
                          selectedBookId === b.id ? 'sp-pill-primary' : ''
                        }`}
                      >
                        {b.volumeNumber}: {b.shortTitle}
                      </button>
                    ))}
                  </div>
                </div>

                <QuizEngine
                  key={`law2027-${selectedBookId}`}
                  bookId={selectedBookId === 'all' ? 'exam-all-volumes' : selectedBookId}
                  bookTitle={
                    selectedBookId === 'all'
                      ? 'Tổng hợp 30 câu cập nhật Luật 60/2026 & TT 79/2025'
                      : books.find((b) => b.id === selectedBookId)?.title ?? ''
                  }
                  questions={law2027Questions}
                  savedAttempt={
                    bookProgress.quizAttempts[
                      selectedBookId === 'all' ? 'exam-all-volumes' : selectedBookId
                    ]
                  }
                  onComplete={(attempt) => void saveQuizAttempt(attempt)}
                />
              </div>
            )}
          </>
        )}
      </div>

      {/* Question Inspector Modal (opened by clicking any [Câu #] pill) */}
      {inspectedQuestion && (
        <QuestionInspectorModal
          question={inspectedQuestion}
          topic={topicsMap[inspectedQuestion.topicId]}
          isMastered={progress.masteredIds.includes(inspectedQuestion.id)}
          isBookmarked={progress.bookmarkedIds.includes(inspectedQuestion.id)}
          onToggleMastered={toggleMastered}
          onToggleBookmarked={toggleBookmarked}
          onInspectWithQuanSu={openQuanSuForQuestion}
          onClose={() => setInspectedQuestionId(null)}
        />
      )}

      {/* Quân Sư Đấu Thầu Interactive Drawer */}
      {isLoaded && (
        <QuanSuDrawer
          open={quanSuOpen}
          onToggle={() => setQuanSuOpen((v) => !v)}
          questions={questions}
          contextQuestion={contextQuestion ?? questions[0] ?? null}
          requestedQuestion={quanSuRequestedQ}
          onConsumeRequestedQuestion={() => setQuanSuRequestedQ(null)}
          onOpenQuestionModal={(id) => setInspectedQuestionId(id)}
          onJumpSpeedFilter={(special, q) => {
            setSpeedTopic('ALL');
            setSpeedSpecial(special);
            setSpeedQuery(q ?? '');
            setActiveTab('speed');
          }}
        />
      )}
    </EditorialChrome>
  );
};
