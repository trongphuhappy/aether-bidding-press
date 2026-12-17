import { describe, expect, it } from 'vitest';
import questions340Raw from '@infrastructure/data/exam340/questions340.json';
import { EMPTY_EXAM_BANK_PROGRESS, type ExamBankQuestion } from '@domain/entities/ExamBank';
import {
  SPECIAL_GROUPS,
  analyzeQuestionTactics,
  canShuffleQuestionOptions,
  filterExamQuestions,
  generateMockExamPaper,
  gradeMockExamAttempt,
} from '../examBankService';

const QUESTIONS = questions340Raw as ExamBankQuestion[];

describe('examBankService (340-question certification bank)', () => {
  it('contains all 340 questions and 72 trap questions cleanly normalized', () => {
    expect(QUESTIONS.length).toBe(340);
    expect(QUESTIONS.filter((q) => q.isTrap).length).toBe(72);
    expect(SPECIAL_GROUPS.ALL_CORRECT_18.length).toBe(18);
    expect(SPECIAL_GROUPS.TWO_CORRECT_20.length).toBe(20);
    expect(SPECIAL_GROUPS.TRAP_ALL_16.length).toBe(16);
    expect(SPECIAL_GROUPS.TRAP_TWO_30.length).toBe(30);
    expect(SPECIAL_GROUPS.ALL_WRONG_3.length).toBe(3);
  });

  it('filters by trap group, numeric ID, and Vietnamese diacritic-insensitive search', () => {
    const traps = filterExamQuestions(QUESTIONS, EMPTY_EXAM_BANK_PROGRESS, { special: 'TRAP' });
    expect(traps.length).toBe(72);

    const byId = filterExamQuestions(QUESTIONS, EMPTY_EXAM_BANK_PROGRESS, { query: '#115' });
    expect(byId.length).toBe(1);
    expect(byId[0].id).toBe(115);

    const byKeyword = filterExamQuestions(QUESTIONS, EMPTY_EXAM_BANK_PROGRESS, {
      query: '500 trieu',
    });
    expect(byKeyword.length).toBeGreaterThan(0);
  });

  it('prevents shuffling options for combined-letter answers like "Tất cả phương án trên"', () => {
    const q2 = QUESTIONS.find((q) => q.id === 2)!; // "Tất cả phương án trên đều đúng"
    expect(canShuffleQuestionOptions(q2)).toBe(false);

    const q1 = QUESTIONS.find((q) => q.id === 1)!;
    expect(canShuffleQuestionOptions(q1)).toBe(true);
  });

  it('generates balanced 60-question certification exam across all 10 topics and grades on 100 scale', () => {
    const paper = generateMockExamPaper(QUESTIONS, EMPTY_EXAM_BANK_PROGRESS, {
      modeName: 'Đề chuẩn 60 câu',
      count: 60,
      durationSec: 3600,
      shuffleQuestions: true,
      shuffleOptions: true,
    });
    expect(paper.length).toBe(60);
    const topicSet = new Set(paper.map((q) => q.topicId));
    expect(topicSet.size).toBe(10);

    const halfAnswers = Object.fromEntries(
      paper.slice(0, 36).map((q) => [q.id, q.answer]),
    );
    const graded = gradeMockExamAttempt(paper, halfAnswers, 'Đề chuẩn 60 câu', 1200);
    expect(graded.correct).toBe(36);
    expect(graded.score100).toBe(60);
    expect(graded.passed).toBe(true);
    expect(graded.wrongIds.length).toBe(24);
  });

  it('runs Quân Sư tactical analysis across trap, combined, and standard questions without errors', () => {
    const q115 = QUESTIONS.find((q) => q.id === 115)!; // in TRAP_ALL_16
    const analysis115 = analyzeQuestionTactics(q115);
    expect(analysis115.groupAlert?.tone).toBe('danger');
    expect(analysis115.correctLetter).toBe(q115.answer);

    const q296 = QUESTIONS.find((q) => q.id === 296)!; // in ALL_WRONG_3
    const analysis296 = analyzeQuestionTactics(q296);
    expect(analysis296.groupAlert?.message).toContain('296');
  });
});
