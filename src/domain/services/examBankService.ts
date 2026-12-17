import type {
  ExamBankProgress,
  ExamBankQuestion,
  ExamHistoryRecord,
  ExamQuestionFilter,
  MockExamConfig,
  OptionLetter,
  ShuffledOption,
} from '../entities/ExamBank';
import { normalizeVietnamese } from './searchService';

export const OPTION_LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D'];

/**
 * Statistical question groups across the 340-question Vietnam Bidding Certification Bank.
 * Cleanly centralized in Domain layer (also fixes the ReferenceError present in the original SPA).
 */
export const SPECIAL_GROUPS = {
  ALL_CORRECT_18: [
    2, 10, 11, 101, 113, 118, 123, 135, 184, 213, 222, 231, 238, 256, 260, 262, 277, 286,
  ],
  TWO_CORRECT_20: [
    6, 9, 44, 45, 71, 90, 93, 107, 138, 176, 209, 211, 221, 224, 233, 241, 252, 261, 272, 275,
  ],
  TRAP_ALL_16: [30, 43, 46, 73, 92, 110, 115, 201, 215, 232, 237, 247, 269, 273, 274, 300],
  TRAP_TWO_30: [
    20, 27, 29, 41, 59, 85, 89, 103, 108, 125, 131, 132, 139, 148, 149, 165, 170, 183, 186, 193,
    214, 242, 250, 253, 254, 255, 276, 294, 312, 318,
  ],
  ALL_WRONG_3: [296, 301, 314],
} as const;

export const EXAM_CLUSTERS = [
  { value: 'ALL', label: 'Tất cả cụm câu (1 – 340)' },
  { value: '1-50', label: 'Cụm 1: Câu 1 – 50' },
  { value: '51-100', label: 'Cụm 2: Câu 51 – 100' },
  { value: '101-150', label: 'Cụm 3: Câu 101 – 150' },
  { value: '151-200', label: 'Cụm 4: Câu 151 – 200' },
  { value: '201-250', label: 'Cụm 5: Câu 201 – 250' },
  { value: '251-300', label: 'Cụm 6: Câu 251 – 300' },
  { value: '301-340', label: 'Cụm 7: Câu 301 – 340' },
] as const;

export const QUICK_KEYWORD_TAGS = [
  '05 ngày làm việc',
  '03 ngày làm việc',
  '500 triệu',
  'Hợp đồng tương tự',
  'Cấm thầu',
  'Kiến nghị',
  'Liên danh',
  'Chào giá trực tuyến',
  'Mua sắm trực tuyến',
  'Mua sắm tập trung',
  'Bảo đảm thực hiện hợp đồng',
  'Hủy thầu',
  'CPTPP',
] as const;

export function shuffleItems<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function canShuffleQuestionOptions(q: ExamBankQuestion): boolean {
  const combined = Object.values(q.options).join(' ').toLowerCase();
  if (
    combined.includes('phương án trên') ||
    combined.includes('đáp án trên') ||
    combined.includes('cả 3') ||
    combined.includes('cả 2') ||
    combined.includes('cả hai') ||
    combined.includes('tất cả') ||
    /phương án [abcd]/.test(combined) ||
    /đáp án [abcd]/.test(combined)
  ) {
    return false;
  }
  return true;
}

export function buildQuestionOptions(
  q: ExamBankQuestion,
  doShuffle: boolean,
): ShuffledOption[] {
  const origOrder =
    doShuffle && canShuffleQuestionOptions(q)
      ? shuffleItems(OPTION_LETTERS)
      : [...OPTION_LETTERS];

  return origOrder.map((origLetter, idx) => ({
    displayLetter: OPTION_LETTERS[idx],
    origLetter,
    text: q.options[origLetter] ?? '',
  }));
}

export function filterExamQuestions(
  questions: ExamBankQuestion[],
  progress: ExamBankProgress,
  filter: ExamQuestionFilter,
): ExamBankQuestion[] {
  const masteredSet = new Set(progress.masteredIds);
  const bookmarkedSet = new Set(progress.bookmarkedIds);
  const queryNorm = filter.query ? normalizeVietnamese(filter.query) : '';

  let minId = 1;
  let maxId = 9999;
  if (filter.cluster && filter.cluster !== 'ALL' && filter.cluster.includes('-')) {
    const [a, b] = filter.cluster.split('-').map(Number);
    if (!Number.isNaN(a) && !Number.isNaN(b)) {
      minId = a;
      maxId = b;
    }
  }

  return questions.filter((q) => {
    if (filter.topicId && filter.topicId !== 'ALL' && q.topicId !== filter.topicId) {
      return false;
    }

    if (q.id < minId || q.id > maxId) {
      return false;
    }

    switch (filter.special) {
      case 'TRAP':
        if (!q.isTrap) return false;
        break;
      case 'ALL_CORRECT_18':
        if (!(SPECIAL_GROUPS.ALL_CORRECT_18 as readonly number[]).includes(q.id)) return false;
        break;
      case 'TWO_CORRECT_20':
        if (!(SPECIAL_GROUPS.TWO_CORRECT_20 as readonly number[]).includes(q.id)) return false;
        break;
      case 'COMBINED_38':
        if (
          !(SPECIAL_GROUPS.ALL_CORRECT_18 as readonly number[]).includes(q.id) &&
          !(SPECIAL_GROUPS.TWO_CORRECT_20 as readonly number[]).includes(q.id)
        ) {
          return false;
        }
        break;
      case 'TRAP_ALL_16':
        if (!(SPECIAL_GROUPS.TRAP_ALL_16 as readonly number[]).includes(q.id)) return false;
        break;
      case 'TRAP_TWO_30':
        if (!(SPECIAL_GROUPS.TRAP_TWO_30 as readonly number[]).includes(q.id)) return false;
        break;
      case 'ALL_WRONG_3':
        if (!(SPECIAL_GROUPS.ALL_WRONG_3 as readonly number[]).includes(q.id)) return false;
        break;
      case 'MASTERED':
        if (!masteredSet.has(q.id)) return false;
        break;
      case 'UNMASTERED':
        if (masteredSet.has(q.id)) return false;
        break;
      case 'WRONG':
        if ((progress.wrongCounts[q.id] ?? 0) <= 0) return false;
        break;
      case 'BOOKMARKED':
        if (!bookmarkedSet.has(q.id)) return false;
        break;
      default:
        break;
    }

    if (queryNorm) {
      // Exact numeric ID search support (e.g. "115", "#115", "cau 115")
      const idMatch = queryNorm.match(/^(?:cau\s*|#)?(\d{1,3})$/);
      if (idMatch) {
        return q.id === Number(idMatch[1]);
      }

      const haystack = normalizeVietnamese(
        `${q.id} ${q.question} ${q.questionKeyword} ${q.answerKeyword} ${q.tip} ${q.legalNote} ${q.options.A} ${q.options.B} ${q.options.C} ${q.options.D}`,
      );
      if (!haystack.includes(queryNorm)) return false;
    }

    return true;
  });
}

export function generateMockExamPaper(
  allQuestions: ExamBankQuestion[],
  progress: ExamBankProgress,
  config: MockExamConfig,
): ExamBankQuestion[] {
  if (config.specificIds && config.specificIds.length > 0) {
    const idSet = new Set(config.specificIds);
    const picked = allQuestions.filter((q) => idSet.has(q.id));
    return config.shuffleQuestions ? shuffleItems(picked) : picked;
  }

  let pool = allQuestions.slice();

  if (config.topicId && config.topicId !== 'ALL') {
    pool = pool.filter((q) => q.topicId === config.topicId);
  }
  if (config.fromId !== undefined) {
    pool = pool.filter((q) => q.id >= config.fromId!);
  }
  if (config.toId !== undefined) {
    pool = pool.filter((q) => q.id <= config.toId!);
  }
  if (config.onlyTraps) {
    pool = pool.filter((q) => q.isTrap);
  }

  const targetCount = Math.min(config.count, pool.length);

  if (config.prioritizeWeak) {
    const masteredSet = new Set(progress.masteredIds);
    const wrongPool = shuffleItems(pool.filter((q) => (progress.wrongCounts[q.id] ?? 0) > 0));
    const unmasteredPool = shuffleItems(
      pool.filter((q) => (progress.wrongCounts[q.id] ?? 0) === 0 && !masteredSet.has(q.id)),
    );
    const masteredPool = shuffleItems(
      pool.filter((q) => (progress.wrongCounts[q.id] ?? 0) === 0 && masteredSet.has(q.id)),
    );
    const merged = [...wrongPool, ...unmasteredPool, ...masteredPool].slice(0, targetCount);
    return config.shuffleQuestions ? shuffleItems(merged) : merged;
  }

  // Standard 60-question certification exam: balanced proportional distribution across all 10 topics
  if (
    (!config.topicId || config.topicId === 'ALL') &&
    !config.onlyTraps &&
    config.fromId === undefined &&
    config.toId === undefined &&
    targetCount === 60
  ) {
    const byTopic = new Map<string, ExamBankQuestion[]>();
    for (const q of pool) {
      const list = byTopic.get(q.topicId) ?? [];
      list.push(q);
      byTopic.set(q.topicId, list);
    }

    const selected: ExamBankQuestion[] = [];
    const leftovers: ExamBankQuestion[] = [];
    const totalPool = pool.length || 1;

    for (const [, list] of byTopic) {
      const shuffled = shuffleItems(list);
      const quota = Math.max(1, Math.round((list.length / totalPool) * targetCount));
      selected.push(...shuffled.slice(0, quota));
      leftovers.push(...shuffled.slice(quota));
    }

    let result = selected;
    if (result.length > targetCount) {
      result = shuffleItems(result).slice(0, targetCount);
    } else if (result.length < targetCount) {
      result = [...result, ...shuffleItems(leftovers).slice(0, targetCount - result.length)];
    }
    return config.shuffleQuestions ? shuffleItems(result) : result;
  }

  const ordered = config.shuffleQuestions ? shuffleItems(pool) : pool;
  return ordered.slice(0, targetCount);
}

/**
 * Official Vietnam Bidding Certification Grading (Circular 02/2024/TT-BKHĐT / 2025 updates):
 * - Passing threshold: >= 50/100 (or >= 50%)
 * - >= 90: Xuất sắc | 80-89: Giỏi | 60-79: Khá | 50-59: Trung bình | < 50: Chưa đạt
 */
export function gradeMockExamAttempt(
  questions: ExamBankQuestion[],
  answers: Record<number, OptionLetter>,
  modeName: string,
  elapsedSec: number,
  timestamp: string = new Date().toISOString(),
): ExamHistoryRecord {
  const total = questions.length;
  let correct = 0;
  const wrongIds: number[] = [];

  for (const q of questions) {
    if (answers[q.id] === q.answer) {
      correct += 1;
    } else {
      wrongIds.push(q.id);
    }
  }

  const score100 = total === 0 ? 0 : Math.round((correct / total) * 100);
  const passed = score100 >= 50;

  let gradeLabel = 'CHƯA ĐẠT (< 50 điểm)';
  if (score100 >= 90) gradeLabel = 'LOẠI XUẤT SẮC (≥ 90 điểm)';
  else if (score100 >= 80) gradeLabel = 'LOẠI GIỎI (80 – 89 điểm)';
  else if (score100 >= 60) gradeLabel = 'LOẠI KHÁ (60 – 79 điểm)';
  else if (score100 >= 50) gradeLabel = 'LOẠI TRUNG BÌNH — ĐẠT (50 – 59 điểm)';

  return {
    id: `exam-${Date.now()}`,
    date: timestamp,
    modeName,
    total,
    correct,
    score100,
    passed,
    gradeLabel,
    durationSec: elapsedSec,
    wrongIds,
  };
}

export interface TacticalQuestionAnalysis {
  questionId: number;
  isTrap: boolean;
  eliminatedNotes: Array<{ letter: OptionLetter; label: string }>;
  goldenNotes: Array<{ letter: OptionLetter; label: string }>;
  groupAlert?: { tone: 'success' | 'warning' | 'danger'; message: string };
  lengthNote: { isTrapLongest: boolean; message: string };
  correctLetter: OptionLetter;
  correctText: string;
  questionKeyword: string;
  answerKeyword: string;
  tip: string;
}

const DEATH_RULES = [
  { rx: /tổ chuyên gia/i, label: 'Tổ chuyên gia (Sai 100% khi đứng riêng)' },
  { rx: /bên mời thầu/i, label: 'Bên mời thầu (Sai 100% khi đứng riêng theo Luật mới)' },
  {
    rx: /^người có thẩm quyền\.?$/i,
    label: 'Người có thẩm quyền đứng 1 mình (Sai 90%, chỉ đúng Câu 151)',
  },
  { rx: /trong mọi trường hợp/i, label: 'Trong mọi trường hợp (Sai 100%)' },
  { rx: /\bbắt buộc\b/i, label: 'Bắt buộc (Sai 100% khi chỉ 1 đáp án có)' },
  { rx: /\bchỉ được\b/i, label: 'Chỉ được (Sai 100% khi chỉ 1 đáp án có)' },
  { rx: /mà không/i, label: 'Mà không... (Sai 100% khi chỉ 1 đáp án có)' },
  { rx: /tiếp tục đánh giá/i, label: 'Tiếp tục đánh giá (Sai 100% khi chỉ 1 đáp án có)' },
  {
    rx: /(tất cả.*đều sai|các phương án trên đều sai|phương án a và b đều sai)/i,
    label: 'Đều sai (Sai 89%–100%, chỉ đúng Câu 296, 301, 314)',
  },
];

const GOLDEN_RULES = [
  { rx: /dự án, gói thầu/i, label: 'của dự án, gói thầu (Đúng 100%)' },
  {
    rx: /(được tự quyết định|tự quyết định|có quyền quyết định)/i,
    label: 'tự quyết định / có quyền quyết định (Đúng 100%)',
  },
  { rx: /\b50%/i, label: 'con số vàng 50% (Đúng 100%)' },
  { rx: /\b70%/i, label: 'con số vàng 70% (Đúng 67%)' },
  { rx: /\bcó thể\b/i, label: "ngôn ngữ mở 'có thể' (Đúng 81,8%)" },
  { rx: /một trong các/i, label: "ngôn ngữ mở 'một trong các' (Đúng 80%)" },
  { rx: /trừ trường hợp/i, label: "ngoại lệ 'trừ trường hợp' (Đúng 80%)" },
  { rx: /trên cơ sở bảo đảm/i, label: "'trên cơ sở bảo đảm...' (Đúng 71,4%)" },
  { rx: /^chủ đầu tư\.?$/i, label: 'Chủ đầu tư (Chủ thể có thẩm quyền chính Luật 2025)' },
];

/**
 * Pure Domain Engine for "Quân Sư Đấu Thầu" statistical analysis & elimination tactics.
 */
export function analyzeQuestionTactics(q: ExamBankQuestion): TacticalQuestionAnalysis {
  const eliminatedNotes: Array<{ letter: OptionLetter; label: string }> = [];
  for (const rule of DEATH_RULES) {
    const matched = OPTION_LETTERS.filter((letter) => rule.rx.test((q.options[letter] ?? '').trim()));
    if (matched.length === 1) {
      eliminatedNotes.push({ letter: matched[0], label: rule.label });
    }
  }

  const goldenNotes: Array<{ letter: OptionLetter; label: string }> = [];
  for (const rule of GOLDEN_RULES) {
    const matched = OPTION_LETTERS.filter((letter) => rule.rx.test((q.options[letter] ?? '').trim()));
    if (matched.length === 1) {
      goldenNotes.push({ letter: matched[0], label: rule.label });
    }
  }

  let groupAlert: TacticalQuestionAnalysis['groupAlert'];
  if ((SPECIAL_GROUPS.ALL_CORRECT_18 as readonly number[]).includes(q.id)) {
    groupAlert = {
      tone: 'success',
      message: `Thuộc nhóm 18 câu chọn "Tất cả đều đúng" (3 ý A, B, C bổ sung nhau, không mâu thuẫn) → Khoanh ngay ${q.answer}!`,
    };
  } else if ((SPECIAL_GROUPS.TRAP_ALL_16 as readonly number[]).includes(q.id)) {
    groupAlert = {
      tone: 'danger',
      message: `CẢNH BÁO BẪY CẤP ĐỘ CAO: Nằm trong 16 câu BẪY có dòng "Tất cả/Cả 3 đều đúng" nhưng A, B, C mâu thuẫn nhau → Tuyệt đối KHÔNG chọn D, đáp án chuẩn là ${q.answer}!`,
    };
  } else if ((SPECIAL_GROUPS.TWO_CORRECT_20 as readonly number[]).includes(q.id)) {
    groupAlert = {
      tone: 'success',
      message: `Thuộc nhóm 20 câu chọn "Hai phương án (A&B / B&C / A&C) đều đúng" → Khoanh ${q.answer}!`,
    };
  } else if ((SPECIAL_GROUPS.TRAP_TWO_30 as readonly number[]).includes(q.id)) {
    groupAlert = {
      tone: 'warning',
      message: `CẢNH BÁO BẪY GỘP 2 Ý: Có phương án gộp 2 ý nhưng là BẪY — chỉ có 1 ý đúng duy nhất là ${q.answer}!`,
    };
  } else if ((SPECIAL_GROUPS.ALL_WRONG_3 as readonly number[]).includes(q.id)) {
    groupAlert = {
      tone: 'danger',
      message: `1 trong 3 câu hiếm hoi chọn "Các phương án trên đều sai" (Câu 296, 301, 314) → Khoanh D!`,
    };
  }

  const lengths = OPTION_LETTERS.map((letter) => ({
    letter,
    len: (q.options[letter] ?? '').trim().length,
  })).sort((a, b) => b.len - a.len);

  const longest = lengths[0];
  const isNegativeQ = /(không phải|không đúng|không phù hợp|không thuộc|nào sau đây là sai)/i.test(
    q.question,
  );
  const isTrapLongest = longest.letter !== q.answer;
  const lengthNote = {
    isTrapLongest,
    message: isTrapLongest
      ? `Cảnh báo bẫy câu dài: Phương án dài nhất là ${longest.letter} (${longest.len} ký tự) nhưng là ĐÁP ÁN SAI${
          isNegativeQ ? ' (vì đây là câu hỏi PHỦ ĐỊNH tìm câu sai)' : ''
        }. Đừng bị độ dài đánh lừa!`
      : `Ở câu này phương án dài nhất (${longest.letter}) trùng với đáp án đúng.`,
  };

  return {
    questionId: q.id,
    isTrap: q.isTrap,
    eliminatedNotes,
    goldenNotes,
    groupAlert,
    lengthNote,
    correctLetter: q.answer,
    correctText: q.options[q.answer] ?? '',
    questionKeyword: q.questionKeyword,
    answerKeyword: q.answerKeyword,
    tip: q.tip,
  };
}
