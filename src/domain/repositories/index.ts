import type { Book, QuizQuestion } from '../entities/Book';
import type {
  ExamBankProgress,
  ExamBankQuestion,
  ExamTopic,
  MasterTipSection,
} from '../entities/ExamBank';
import type { LegalUpdate } from '../entities/LegalUpdate';
import type { QuizAttempt, UserProgress } from '../entities/UserProgress';

/**
 * Dependency Inversion Contracts (Clean Architecture).
 * Infrastructure adapters (Static, REST API, GraphQL, Supabase) implement these interfaces.
 */
export interface IBookRepository {
  getAllBooks(): Promise<Book[]>;
  getBookBySlug(slug: string): Promise<Book | null>;
  getAllQuizQuestions(): Promise<QuizQuestion[]>;
}

export interface ILegalRepository {
  getAllUpdates(): Promise<LegalUpdate[]>;
  getUpdatesForBook(slug: string): Promise<LegalUpdate[]>;
}

export interface IProgressRepository {
  getProgress(): Promise<UserProgress>;
  toggleChapterCompleted(chapterId: string): Promise<UserProgress>;
  toggleBookBookmark(slug: string): Promise<UserProgress>;
  saveQuizAttempt(attempt: QuizAttempt): Promise<UserProgress>;
  setLastVisitedBook(slug: string): Promise<UserProgress>;
  resetProgress(): Promise<UserProgress>;
}

export interface IExamBankRepository {
  getQuestions(): Promise<ExamBankQuestion[]>;
  getTopics(): Promise<ExamTopic[]>;
  getMasterTips(): Promise<MasterTipSection[]>;
  getProgress(): Promise<ExamBankProgress>;
  saveProgress(progress: ExamBankProgress): Promise<ExamBankProgress>;
  resetProgress(): Promise<ExamBankProgress>;
}
