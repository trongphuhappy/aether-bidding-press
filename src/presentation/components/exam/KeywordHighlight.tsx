import React from 'react';

interface KeywordHighlightProps {
  text: string;
  keyword?: string;
  enabled?: boolean;
  tone?: 'question' | 'answer';
}

/**
 * Safely highlights a matching keyword phrase inside question prompts or answer options
 * without dangerouslySetInnerHTML.
 */
export const KeywordHighlight: React.FC<KeywordHighlightProps> = ({
  text,
  keyword,
  enabled = true,
  tone = 'question',
}) => {
  if (!enabled || !keyword || keyword.trim().length < 2) {
    return <>{text}</>;
  }

  const cleanKw = keyword.trim();
  const idx = text.toLowerCase().indexOf(cleanKw.toLowerCase());
  if (idx === -1) return <>{text}</>;

  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + cleanKw.length);
  const after = text.slice(idx + cleanKw.length);

  const badgeClass =
    tone === 'question'
      ? 'px-1 py-0.5 rounded-[3px] bg-amber-300/65 text-[#1C1B19] font-medium'
      : 'px-1 py-0.5 rounded-[3px] bg-emerald-300/70 text-[#0A2E20] font-medium';

  return (
    <>
      {before}
      <mark className={badgeClass}>{match}</mark>
      {after}
    </>
  );
};

/**
 * Renders light markdown bold (**text**) and line breaks cleanly for cheat-sheet rules.
 */
export const RichTipText: React.FC<{ text: string }> = ({ text }) => {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, lIdx) => {
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={lIdx} className="leading-[1.68]">
            {parts.map((part, pIdx) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return (
                  <strong key={pIdx} className="font-semibold">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return <React.Fragment key={pIdx}>{part}</React.Fragment>;
            })}
          </p>
        );
      })}
    </div>
  );
};
