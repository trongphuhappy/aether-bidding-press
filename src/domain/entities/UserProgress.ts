export interface QuizAttempt {
  bookId: string;
  score: number;
  total: number;
  percentage: number;
  selectedAnswers: Record<string, number>;
  completedAt: string;
}

export interface UserProgress {
  completedChapterIds: string[];
  bookmarkedBookSlugs: string[];
  quizAttempts: Record<string, QuizAttempt>;
  lastVisitedBookSlug?: string;
}

export const EMPTY_USER_PROGRESS: UserProgress = {
  completedChapterIds: [],
  bookmarkedBookSlugs: [],
  quizAttempts: {},
};
