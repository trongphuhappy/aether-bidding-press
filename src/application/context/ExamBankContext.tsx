import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  EMPTY_EXAM_BANK_PROGRESS,
  type ExamBankProgress,
  type ExamBankQuestion,
  type ExamHistoryRecord,
  type ExamTopic,
  type MasterTipSection,
} from '@domain/entities/ExamBank';
import type { IExamBankRepository } from '@domain/repositories';

interface ExamBankContextValue {
  questions: ExamBankQuestion[];
  topics: ExamTopic[];
  topicsMap: Record<string, ExamTopic>;
  masterTips: MasterTipSection[];
  progress: ExamBankProgress;
  isLoaded: boolean;
  ensureLoaded: () => Promise<void>;
  toggleMastered: (questionId: number) => void;
  markLearning: (questionId: number) => void;
  toggleBookmarked: (questionId: number) => void;
  recordAnswerOutcome: (questionId: number, isCorrect: boolean) => void;
  recordMockExamResult: (record: ExamHistoryRecord) => void;
  clearExamHistory: () => void;
  resetExamProgress: () => void;
}

const ExamBankContext = createContext<ExamBankContextValue | null>(null);

interface ExamBankProviderProps {
  repository: IExamBankRepository;
  children: React.ReactNode;
}

export const ExamBankProvider: React.FC<ExamBankProviderProps> = ({ repository, children }) => {
  const [questions, setQuestions] = useState<ExamBankQuestion[]>([]);
  const [topics, setTopics] = useState<ExamTopic[]>([]);
  const [masterTips, setMasterTips] = useState<MasterTipSection[]>([]);
  const [progress, setProgress] = useState<ExamBankProgress>(EMPTY_EXAM_BANK_PROGRESS);
  const [isLoaded, setIsLoaded] = useState(false);

  const ensureLoaded = useCallback(async () => {
    if (isLoaded) return;
    const [loadedQuestions, loadedTopics, loadedTips, loadedProgress] = await Promise.all([
      repository.getQuestions(),
      repository.getTopics(),
      repository.getMasterTips(),
      repository.getProgress(),
    ]);
    setQuestions(loadedQuestions);
    setTopics(loadedTopics);
    setMasterTips(loadedTips);
    setProgress(loadedProgress);
    setIsLoaded(true);
  }, [isLoaded, repository]);

  // Load light progress immediately on mount so global badges stay accurate
  useEffect(() => {
    void repository.getProgress().then((p) => setProgress(p));
  }, [repository]);

  const updateProgress = useCallback(
    (updater: (prev: ExamBankProgress) => ExamBankProgress) => {
      setProgress((prev) => {
        const next = updater(prev);
        void repository.saveProgress(next);
        return next;
      });
    },
    [repository],
  );

  const toggleMastered = useCallback(
    (questionId: number) => {
      updateProgress((prev) => {
        const exists = prev.masteredIds.includes(questionId);
        const masteredIds = exists
          ? prev.masteredIds.filter((id) => id !== questionId)
          : [...prev.masteredIds, questionId];
        const learningIds = exists
          ? prev.learningIds
          : prev.learningIds.filter((id) => id !== questionId);
        return { ...prev, masteredIds, learningIds };
      });
    },
    [updateProgress],
  );

  const markLearning = useCallback(
    (questionId: number) => {
      updateProgress((prev) => {
        const masteredIds = prev.masteredIds.filter((id) => id !== questionId);
        const learningIds = prev.learningIds.includes(questionId)
          ? prev.learningIds
          : [...prev.learningIds, questionId];
        return { ...prev, masteredIds, learningIds };
      });
    },
    [updateProgress],
  );

  const toggleBookmarked = useCallback(
    (questionId: number) => {
      updateProgress((prev) => {
        const exists = prev.bookmarkedIds.includes(questionId);
        const bookmarkedIds = exists
          ? prev.bookmarkedIds.filter((id) => id !== questionId)
          : [...prev.bookmarkedIds, questionId];
        return { ...prev, bookmarkedIds };
      });
    },
    [updateProgress],
  );

  const recordAnswerOutcome = useCallback(
    (questionId: number, isCorrect: boolean) => {
      updateProgress((prev) => {
        const wrongCounts = { ...prev.wrongCounts };
        if (isCorrect) {
          delete wrongCounts[questionId];
        } else {
          wrongCounts[questionId] = (wrongCounts[questionId] ?? 0) + 1;
        }
        return { ...prev, wrongCounts };
      });
    },
    [updateProgress],
  );

  const recordMockExamResult = useCallback(
    (record: ExamHistoryRecord) => {
      updateProgress((prev) => {
        const wrongCounts = { ...prev.wrongCounts };
        for (const wid of record.wrongIds) {
          wrongCounts[wid] = (wrongCounts[wid] ?? 0) + 1;
        }
        const examHistory = [record, ...prev.examHistory].slice(0, 25);
        return { ...prev, wrongCounts, examHistory };
      });
    },
    [updateProgress],
  );

  const clearExamHistory = useCallback(() => {
    updateProgress((prev) => ({ ...prev, examHistory: [] }));
  }, [updateProgress]);

  const resetExamProgress = useCallback(() => {
    void repository.resetProgress().then((empty) => setProgress(empty));
  }, [repository]);

  const topicsMap = useMemo(() => {
    const map: Record<string, ExamTopic> = {};
    for (const t of topics) map[t.id] = t;
    return map;
  }, [topics]);

  const value = useMemo<ExamBankContextValue>(
    () => ({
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
    }),
    [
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
    ],
  );

  return <ExamBankContext.Provider value={value}>{children}</ExamBankContext.Provider>;
};

export function useExamBank(): ExamBankContextValue {
  const ctx = useContext(ExamBankContext);
  if (!ctx) {
    throw new Error('useExamBank must be used inside ExamBankProvider');
  }
  return ctx;
}
