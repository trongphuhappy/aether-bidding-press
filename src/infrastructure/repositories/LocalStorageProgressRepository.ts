import type { IProgressRepository } from '@domain/repositories';
import { EMPTY_USER_PROGRESS, type QuizAttempt, type UserProgress } from '@domain/entities/UserProgress';

const STORAGE_KEY = 'dauthau_press_progress_v1';

export class LocalStorageProgressRepository implements IProgressRepository {
  private read(): UserProgress {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...EMPTY_USER_PROGRESS };
      const parsed = JSON.parse(raw) as Partial<UserProgress>;
      return {
        completedChapterIds: Array.isArray(parsed.completedChapterIds)
          ? parsed.completedChapterIds
          : [],
        bookmarkedBookSlugs: Array.isArray(parsed.bookmarkedBookSlugs)
          ? parsed.bookmarkedBookSlugs
          : [],
        quizAttempts: parsed.quizAttempts ?? {},
        lastVisitedBookSlug: parsed.lastVisitedBookSlug,
      };
    } catch {
      return { ...EMPTY_USER_PROGRESS };
    }
  }

  private write(progress: UserProgress): UserProgress {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully in private browsing
    }
    return progress;
  }

  async getProgress(): Promise<UserProgress> {
    return this.read();
  }

  async toggleChapterCompleted(chapterId: string): Promise<UserProgress> {
    const current = this.read();
    const exists = current.completedChapterIds.includes(chapterId);
    const completedChapterIds = exists
      ? current.completedChapterIds.filter((id) => id !== chapterId)
      : [...current.completedChapterIds, chapterId];

    return this.write({ ...current, completedChapterIds });
  }

  async toggleBookBookmark(slug: string): Promise<UserProgress> {
    const current = this.read();
    const exists = current.bookmarkedBookSlugs.includes(slug);
    const bookmarkedBookSlugs = exists
      ? current.bookmarkedBookSlugs.filter((s) => s !== slug)
      : [...current.bookmarkedBookSlugs, slug];

    return this.write({ ...current, bookmarkedBookSlugs });
  }

  async saveQuizAttempt(attempt: QuizAttempt): Promise<UserProgress> {
    const current = this.read();
    return this.write({
      ...current,
      quizAttempts: {
        ...current.quizAttempts,
        [attempt.bookId]: attempt,
      },
    });
  }

  async setLastVisitedBook(slug: string): Promise<UserProgress> {
    const current = this.read();
    return this.write({ ...current, lastVisitedBookSlug: slug });
  }

  async resetProgress(): Promise<UserProgress> {
    return this.write({ ...EMPTY_USER_PROGRESS });
  }
}
