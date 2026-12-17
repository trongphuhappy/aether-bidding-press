import { describe, expect, it } from 'vitest';
import {
  buildQuizAttemptRecord,
  calculateOverallMastery,
  evaluateQuizAttempt,
} from '../quizScoringService';
import {
  daysUntilEffectiveDate,
  filterUpdates,
  getLegalStatusLabel,
  sortUpdatesChronologically,
} from '../legalStatusService';
import { normalizeVietnamese, searchKnowledgeBase } from '../searchService';
import { BOOKS_CATALOG } from '@infrastructure/data/books';
import { LEGAL_UPDATES_DATA } from '@infrastructure/data/legalUpdates';
import { EMPTY_USER_PROGRESS } from '@domain/entities/UserProgress';

describe('quizScoringService', () => {
  it('scores perfect quiz attempt and marks as passed', () => {
    const questions = BOOKS_CATALOG[0].quizQuestions;
    const answers = Object.fromEntries(questions.map((q) => [q.id, q.correctIndex]));

    const result = evaluateQuizAttempt(questions, answers);
    expect(result.score).toBe(questions.length);
    expect(result.percentage).toBe(100);
    expect(result.passed).toBe(true);
  });

  it('calculates overall mastery combining chapter progress and passed books', () => {
    const attempt = buildQuizAttemptRecord(
      BOOKS_CATALOG[0].id,
      BOOKS_CATALOG[0].quizQuestions,
      Object.fromEntries(BOOKS_CATALOG[0].quizQuestions.map((q) => [q.id, q.correctIndex])),
      '2026-12-17T08:00:00Z',
    );

    const mastery = calculateOverallMastery(
      {
        ...EMPTY_USER_PROGRESS,
        completedChapterIds: ['b1-c1', 'b1-c2', 'b1-c3'],
        quizAttempts: { [BOOKS_CATALOG[0].id]: attempt },
      },
      6,
      18,
    );

    expect(mastery.completedChapters).toBe(3);
    expect(mastery.passedBooks).toBe(1);
    expect(mastery.averageQuizScore).toBe(100);
    expect(mastery.overallCompletionPct).toBe(17);
  });
});

describe('legalStatusService', () => {
  it('computes countdown days accurately and formats status labels', () => {
    const days = daysUntilEffectiveDate('2027-03-01', new Date('2026-12-17T00:00:00Z'));
    expect(days).toBe(74);
    expect(getLegalStatusLabel('upcoming')).toBe('SẮP HIỆU LỰC');
    expect(getLegalStatusLabel('active')).toBe('ĐANG HIỆU LỰC');
  });

  it('sorts legal updates descending and filters by document type', () => {
    const sorted = sortUpdatesChronologically(LEGAL_UPDATES_DATA, 'desc');
    expect(sorted[0].documentNumber).toBe('60/2026/QH16');

    const decrees = filterUpdates(sorted, { type: 'Nghị định' });
    expect(decrees.every((d) => d.documentType === 'Nghị định')).toBe(true);
    expect(decrees.length).toBeGreaterThanOrEqual(1);
  });
});

describe('searchService', () => {
  it('supports Vietnamese diacritic-insensitive search across books, chapters, and case studies', () => {
    expect(normalizeVietnamese('Chỉ Định Thầu — Nghị Định 214')).toBe('chi dinh thau — nghi dinh 214');

    const hits = searchKnowledgeBase(BOOKS_CATALOG, 'chi dinh thau');
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.some((h) => h.bookSlug === 'ke-hoach-va-hinh-thuc-lua-chon-nha-thau')).toBe(true);

    const law2026Hits = searchKnowledgeBase(BOOKS_CATALOG, '60/2026');
    expect(law2026Hits.length).toBeGreaterThan(0);
  });
});
