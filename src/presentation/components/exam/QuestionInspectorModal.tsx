import React, { useEffect } from 'react';
import { CheckCircle2, Flame, Lightbulb, Scale, Sparkles, Star, X } from 'lucide-react';
import type { ExamBankQuestion, ExamTopic } from '@domain/entities/ExamBank';
import { OPTION_LETTERS } from '@domain/services/examBankService';
import { KeywordHighlight } from './KeywordHighlight';

interface QuestionInspectorModalProps {
  question: ExamBankQuestion;
  topic?: ExamTopic;
  isMastered: boolean;
  isBookmarked: boolean;
  onToggleMastered: (id: number) => void;
  onToggleBookmarked: (id: number) => void;
  onInspectWithQuanSu: (question: ExamBankQuestion) => void;
  onClose: () => void;
}

export const QuestionInspectorModal: React.FC<QuestionInspectorModalProps> = ({
  question,
  topic,
  isMastered,
  isBookmarked,
  onToggleMastered,
  onToggleBookmarked,
  onInspectWithQuanSu,
  onClose,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết Câu ${question.id}`}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto sp-thin-scroll rounded-[8px] bg-[#F7F5EE] text-[#1C1B19] border border-[#1C1B19]/30 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#1C1B19]/20 flex items-center justify-between gap-3 sticky top-0 bg-[#F7F5EE] z-10">
          <div className="flex flex-wrap items-center gap-2 font-tech text-[11px] uppercase">
            <span className="px-2.5 py-0.5 rounded bg-[#1C1B19] text-[#F7F5EE] font-semibold">
              CÂU #{question.id}
            </span>
            {topic && (
              <span className="px-2 py-0.5 rounded border border-[#1C1B19]/30">
                {topic.shortName}
              </span>
            )}
            {question.isTrap && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-700 text-white text-[10px]">
                <Flame className="w-3 h-3" />
                <span>CÂU BẪY</span>
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded hover:bg-black/8 cursor-pointer"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {question.legalNote && (
            <p className="inline-flex items-center gap-1.5 font-tech text-[11px] text-[#1C1B19]/75">
              <Scale className="w-3.5 h-3.5 shrink-0" />
              <span>{question.legalNote}</span>
            </p>
          )}

          <h3 className="font-body text-[16.5px] font-medium leading-[1.6]">
            <KeywordHighlight
              text={question.question}
              keyword={question.questionKeyword}
              tone="question"
            />
          </h3>

          <div className="space-y-2">
            {OPTION_LETTERS.map((letter) => {
              const isCorrect = letter === question.answer;
              return (
                <div
                  key={letter}
                  className={`p-3.5 rounded-[6px] border text-[14px] leading-[1.55] flex items-start gap-3 ${
                    isCorrect
                      ? 'border-emerald-700 bg-emerald-600/12 font-medium'
                      : 'border-[#1C1B19]/20 bg-white/60 opacity-85'
                  }`}
                >
                  <span
                    className={`font-tech text-[11px] font-semibold px-2 py-0.5 rounded shrink-0 ${
                      isCorrect ? 'bg-emerald-800 text-white' : 'bg-[#1C1B19]/10'
                    }`}
                  >
                    {letter}
                  </span>
                  <span>
                    <KeywordHighlight
                      text={question.options[letter]}
                      keyword={isCorrect ? question.answerKeyword : undefined}
                      tone="answer"
                    />
                  </span>
                </div>
              );
            })}
          </div>

          {question.tip && (
            <div className="p-4 rounded-[6px] border border-amber-700/35 bg-amber-50 space-y-1">
              <p className="font-tech text-[10.5px] uppercase tracking-wider font-semibold text-amber-950 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>MẸO GHI NHỚ NHANH 3 GIÂY</span>
              </p>
              <p className="font-body text-[13.5px] leading-[1.65] text-amber-950/90">
                {question.tip}
              </p>
            </div>
          )}

          {question.explanation && (
            <div className="p-4 rounded-[6px] border border-[#1C1B19]/20 bg-white/80 space-y-1">
              <p className="font-tech text-[10.5px] uppercase tracking-wider font-semibold opacity-75">
                [ GIẢI THÍCH PHÁP LÝ CHI TIẾT ]
              </p>
              <p className="font-body text-[13.5px] leading-[1.68] opacity-90">
                {question.explanation}
              </p>
            </div>
          )}

          <div className="pt-3 border-t border-dotted border-[#1C1B19]/30 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleMastered(question.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-tech text-[11px] uppercase cursor-pointer transition ${
                  isMastered
                    ? 'bg-emerald-800 text-white border-emerald-800'
                    : 'border-[#1C1B19]/40 hover:bg-[#1C1B19] hover:text-white'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isMastered ? 'Đã thuộc lòng' : 'Đánh dấu Đã thuộc'}</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleBookmarked(question.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-tech text-[11px] uppercase cursor-pointer transition ${
                  isBookmarked
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'border-[#1C1B19]/40 hover:bg-[#1C1B19] hover:text-white'
                }`}
              >
                <Star className="w-3.5 h-3.5" />
                <span>{isBookmarked ? 'Đã lưu sao' : 'Lưu câu khó'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onInspectWithQuanSu(question);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1C1B19] text-[#F7F5EE] hover:opacity-85 font-tech text-[11px] uppercase cursor-pointer transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Quân Sư soi câu này</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
