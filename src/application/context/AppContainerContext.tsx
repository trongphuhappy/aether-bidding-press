import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Book } from '@domain/entities/Book';
import type { LegalUpdate } from '@domain/entities/LegalUpdate';
import { EMPTY_USER_PROGRESS, type QuizAttempt, type UserProgress } from '@domain/entities/UserProgress';
import type { IBookRepository, ILegalRepository, IProgressRepository } from '@domain/repositories';
import { calculateOverallMastery, type OverallMasterySummary } from '@domain/services/quizScoringService';

export type SurfaceMode = 'foil' | 'paper' | 'nocturne';
export type LegalLens = 'current-2026' | 'upcoming-2027';

export interface AppRepositories {
  bookRepository: IBookRepository;
  legalRepository: ILegalRepository;
  progressRepository: IProgressRepository;
}

interface AppContainerContextValue {
  books: Book[];
  legalUpdates: LegalUpdate[];
  progress: UserProgress;
  mastery: OverallMasterySummary;
  isLoading: boolean;
  surfaceMode: SurfaceMode;
  cycleSurfaceMode: () => void;
  setSurfaceMode: (mode: SurfaceMode) => void;
  legalLens: LegalLens;
  setLegalLens: (lens: LegalLens) => void;
  toggleChapterCompleted: (chapterId: string) => Promise<void>;
  toggleBookBookmark: (slug: string) => Promise<void>;
  saveQuizAttempt: (attempt: QuizAttempt) => Promise<void>;
  recordVisitedBook: (slug: string) => Promise<void>;
  resetProgress: () => Promise<void>;
}

const AppContainerContext = createContext<AppContainerContextValue | null>(null);

interface AppContainerProviderProps {
  repositories: AppRepositories;
  children: React.ReactNode;
}

export const AppContainerProvider: React.FC<AppContainerProviderProps> = ({
  repositories,
  children,
}) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [legalUpdates, setLegalUpdates] = useState<LegalUpdate[]>([]);
  const [progress, setProgress] = useState<UserProgress>(EMPTY_USER_PROGRESS);
  const [isLoading, setIsLoading] = useState(true);
  const [surfaceMode, setSurfaceMode] = useState<SurfaceMode>('foil');
  const [legalLens, setLegalLens] = useState<LegalLens>('current-2026');

  useEffect(() => {
    let active = true;
    async function bootstrap() {
      const [loadedBooks, loadedUpdates, loadedProgress] = await Promise.all([
        repositories.bookRepository.getAllBooks(),
        repositories.legalRepository.getAllUpdates(),
        repositories.progressRepository.getProgress(),
      ]);
      if (!active) return;
      setBooks(loadedBooks);
      setLegalUpdates(loadedUpdates);
      setProgress(loadedProgress);
      setIsLoading(false);
    }
    void bootstrap();
    return () => {
      active = false;
    };
  }, [repositories]);

  const cycleSurfaceMode = useCallback(() => {
    setSurfaceMode((prev) => {
      if (prev === 'foil') return 'paper';
      if (prev === 'paper') return 'nocturne';
      return 'foil';
    });
  }, []);

  const toggleChapterCompleted = useCallback(
    async (chapterId: string) => {
      const next = await repositories.progressRepository.toggleChapterCompleted(chapterId);
      setProgress(next);
    },
    [repositories],
  );

  const toggleBookBookmark = useCallback(
    async (slug: string) => {
      const next = await repositories.progressRepository.toggleBookBookmark(slug);
      setProgress(next);
    },
    [repositories],
  );

  const saveQuizAttempt = useCallback(
    async (attempt: QuizAttempt) => {
      const next = await repositories.progressRepository.saveQuizAttempt(attempt);
      setProgress(next);
    },
    [repositories],
  );

  const recordVisitedBook = useCallback(
    async (slug: string) => {
      const next = await repositories.progressRepository.setLastVisitedBook(slug);
      setProgress(next);
    },
    [repositories],
  );

  const resetProgress = useCallback(async () => {
    const next = await repositories.progressRepository.resetProgress();
    setProgress(next);
  }, [repositories]);

  const totalChapters = useMemo(
    () => books.reduce((sum, b) => sum + b.chapters.length, 0),
    [books],
  );

  const mastery = useMemo(
    () => calculateOverallMastery(progress, books.length, totalChapters),
    [progress, books.length, totalChapters],
  );

  const value = useMemo<AppContainerContextValue>(
    () => ({
      books,
      legalUpdates,
      progress,
      mastery,
      isLoading,
      surfaceMode,
      cycleSurfaceMode,
      setSurfaceMode,
      legalLens,
      setLegalLens,
      toggleChapterCompleted,
      toggleBookBookmark,
      saveQuizAttempt,
      recordVisitedBook,
      resetProgress,
    }),
    [
      books,
      legalUpdates,
      progress,
      mastery,
      isLoading,
      surfaceMode,
      cycleSurfaceMode,
      legalLens,
      toggleChapterCompleted,
      toggleBookBookmark,
      saveQuizAttempt,
      recordVisitedBook,
      resetProgress,
    ],
  );

  return <AppContainerContext.Provider value={value}>{children}</AppContainerContext.Provider>;
};

export function useAppContainer(): AppContainerContextValue {
  const ctx = useContext(AppContainerContext);
  if (!ctx) {
    throw new Error('useAppContainer must be used inside AppContainerProvider');
  }
  return ctx;
}
