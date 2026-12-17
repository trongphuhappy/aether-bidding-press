import type { IExamBankRepository } from '@domain/repositories';
import {
  EMPTY_EXAM_BANK_PROGRESS,
  type ExamBankProgress,
  type ExamBankQuestion,
  type ExamTopic,
  type MasterTipSection,
} from '@domain/entities/ExamBank';

const EXAM340_STORAGE_KEY = 'dauthau_press_exam340_v1';

/**
 * Lazy-loaded Static Adapter for the 340-Question Certification Bank + 7 Master Tip Tables.
 * Dynamic imports keep initial homepage/book bundles fast while supporting instant swap to a REST/Supabase backend.
 */
export class StaticExamBankRepository implements IExamBankRepository {
  private questionsCache: ExamBankQuestion[] | null = null;
  private metaCache: { topics: ExamTopic[]; masterTips: MasterTipSection[] } | null = null;

  async getQuestions(): Promise<ExamBankQuestion[]> {
    if (!this.questionsCache) {
      const mod = await import('../data/exam340/questions340.json');
      this.questionsCache = mod.default as ExamBankQuestion[];
    }
    return this.questionsCache;
  }

  private async loadMeta() {
    if (!this.metaCache) {
      const mod = await import('../data/exam340/topicsAndTips.json');
      this.metaCache = mod.default as {
        topics: ExamTopic[];
        masterTips: MasterTipSection[];
      };
    }
    return this.metaCache;
  }

  async getTopics(): Promise<ExamTopic[]> {
    const meta = await this.loadMeta();
    return meta.topics;
  }

  async getMasterTips(): Promise<MasterTipSection[]> {
    const meta = await this.loadMeta();
    return meta.masterTips;
  }

  async getProgress(): Promise<ExamBankProgress> {
    try {
      const raw = window.localStorage.getItem(EXAM340_STORAGE_KEY);
      if (!raw) return { ...EMPTY_EXAM_BANK_PROGRESS };
      const parsed = JSON.parse(raw) as Partial<ExamBankProgress>;
      return {
        masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
        learningIds: Array.isArray(parsed.learningIds) ? parsed.learningIds : [],
        wrongCounts: parsed.wrongCounts ?? {},
        bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      };
    } catch {
      return { ...EMPTY_EXAM_BANK_PROGRESS };
    }
  }

  async saveProgress(progress: ExamBankProgress): Promise<ExamBankProgress> {
    try {
      window.localStorage.setItem(EXAM340_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Gracefully ignore storage quota issues
    }
    return progress;
  }

  async resetProgress(): Promise<ExamBankProgress> {
    return this.saveProgress({ ...EMPTY_EXAM_BANK_PROGRESS });
  }
}
