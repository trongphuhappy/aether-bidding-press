export type OptionLetter = 'A' | 'B' | 'C' | 'D';

export interface ExamTopic {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  color: string;
  desc: string;
  /** Cross-link to the corresponding Đấu Thầu Press book volume */
  relatedBookSlug: string;
}

export interface ExamBankQuestion {
  id: number;
  question: string;
  options: Record<OptionLetter, string>;
  answer: OptionLetter;
  topicId: string;
  legalNote: string;
  questionKeyword: string;
  answerKeyword: string;
  tip: string;
  explanation: string;
  isTrap: boolean;
  trapGroup: string;
}

export interface MasterTipItem {
  key: string;
  rule: string;
  questions: number[];
}

export interface MasterTipSection {
  id: string;
  title: string;
  icon: string;
  badge: string;
  summary: string;
  items: MasterTipItem[];
}

export interface ExamHistoryRecord {
  id: string;
  date: string;
  modeName: string;
  total: number;
  correct: number;
  score100: number;
  passed: boolean;
  gradeLabel: string;
  durationSec: number;
  wrongIds: number[];
}

export interface ExamBankProgress {
  masteredIds: number[];
  learningIds: number[];
  wrongCounts: Record<number, number>;
  bookmarkedIds: number[];
  examHistory: ExamHistoryRecord[];
}

export const EMPTY_EXAM_BANK_PROGRESS: ExamBankProgress = {
  masteredIds: [],
  learningIds: [],
  wrongCounts: {},
  bookmarkedIds: [],
  examHistory: [],
};

export type ExamSpecialFilter =
  | 'ALL'
  | 'TRAP'
  | 'ALL_CORRECT_18'
  | 'TWO_CORRECT_20'
  | 'COMBINED_38'
  | 'TRAP_ALL_16'
  | 'TRAP_TWO_30'
  | 'ALL_WRONG_3'
  | 'UNMASTERED'
  | 'MASTERED'
  | 'WRONG'
  | 'BOOKMARKED';

export interface ExamQuestionFilter {
  topicId?: string;
  cluster?: string; // e.g. '1-50', '51-100', ...
  special?: ExamSpecialFilter;
  query?: string;
}

export interface ShuffledOption {
  displayLetter: OptionLetter;
  origLetter: OptionLetter;
  text: string;
}

export interface MockExamConfig {
  modeName: string;
  count: number;
  durationSec: number; // 0 = unlimited
  topicId?: string;
  fromId?: number;
  toId?: number;
  onlyTraps?: boolean;
  prioritizeWeak?: boolean;
  specificIds?: number[];
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
}
