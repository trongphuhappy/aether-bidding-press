import type { QuizQuestion } from '../entities/Book';
import type { QuizAttempt, UserProgress } from '../entities/UserProgress';

export interface QuizEvaluationResult {
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  gradeLabel: string;
  questionResults: Array<{
    questionId: string;
    isCorrect: boolean;
    selectedIndex: number | undefined;
    correctIndex: number;
  }>;
}

export function evaluateQuizAttempt(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>,
): QuizEvaluationResult {
  const total = questions.length;
  let score = 0;

  const questionResults = questions.map((q) => {
    const selectedIndex = selectedAnswers[q.id];
    const isCorrect = selectedIndex === q.correctIndex;
    if (isCorrect) score += 1;
    return {
      questionId: q.id,
      isCorrect,
      selectedIndex,
      correctIndex: q.correctIndex,
    };
  });

  const percentage = total === 0 ? 0 : Math.round((score / total) * 100);
  const passed = percentage >= 80;

  let gradeLabel = 'Cần ôn tập thêm';
  if (percentage === 100) gradeLabel = 'Xuất sắc — Nắm vững luật định';
  else if (percentage >= 80) gradeLabel = 'Đạt chuẩn nghiệp vụ đấu thầu';
  else if (percentage >= 60) gradeLabel = 'Khá — Rà soát lại điều khoản sai';

  return {
    score,
    total,
    percentage,
    passed,
    gradeLabel,
    questionResults,
  };
}

export function buildQuizAttemptRecord(
  bookId: string,
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>,
  timestamp: string = new Date().toISOString(),
): QuizAttempt {
  const result = evaluateQuizAttempt(questions, selectedAnswers);
  return {
    bookId,
    score: result.score,
    total: result.total,
    percentage: result.percentage,
    selectedAnswers: { ...selectedAnswers },
    completedAt: timestamp,
  };
}

export interface OverallMasterySummary {
  completedChapters: number;
  totalChapters: number;
  passedBooks: number;
  totalBooks: number;
  averageQuizScore: number;
  overallCompletionPct: number;
}

export function calculateOverallMastery(
  progress: UserProgress,
  totalBooks: number,
  totalChapters: number,
): OverallMasterySummary {
  const completedChapters = progress.completedChapterIds.length;
  const attempts = Object.values(progress.quizAttempts);
  const passedBooks = attempts.filter((a) => a.percentage >= 80).length;
  const averageQuizScore =
    attempts.length === 0
      ? 0
      : Math.round(
          attempts.reduce((acc, item) => acc + item.percentage, 0) / attempts.length,
        );

  const chapterWeight = totalChapters > 0 ? (completedChapters / totalChapters) * 60 : 0;
  const quizWeight = totalBooks > 0 ? (passedBooks / totalBooks) * 40 : 0;
  const overallCompletionPct = Math.min(100, Math.round(chapterWeight + quizWeight));

  return {
    completedChapters,
    totalChapters,
    passedBooks,
    totalBooks,
    averageQuizScore,
    overallCompletionPct,
  };
}
