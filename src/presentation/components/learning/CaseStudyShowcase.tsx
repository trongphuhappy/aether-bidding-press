import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Image as ImageIcon, Layers, Scale } from 'lucide-react';
import type { CaseStudy } from '@domain/entities/Book';
import { SchematicDiagram } from './SchematicDiagram';

interface CaseStudyShowcaseProps {
  caseStudies: CaseStudy[];
}

export const CaseStudyShowcase: React.FC<CaseStudyShowcaseProps> = ({ caseStudies }) => {
  const [visualMode, setVisualMode] = useState<'diagram' | 'illustration'>('diagram');

  return (
    <div className="space-y-12">
      {caseStudies.map((cs) => (
        <article
          key={cs.id}
          id={`case-${cs.id}`}
          className="rounded-[8px] border border-[var(--sp-border-strong)] bg-[var(--sp-card-bg)] backdrop-blur-sm overflow-hidden"
        >
          {/* Top Metadata Ribbon */}
          <div className="px-5 sm:px-8 py-4 border-b border-[var(--sp-border)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="sp-bracket px-2.5 py-0.5 rounded-full border border-[var(--sp-border-strong)]">
                {cs.code}
              </span>
              <span className="font-tech text-[11px] opacity-75">{cs.category}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3 font-tech text-[11px]">
              <span className="px-2.5 py-0.5 rounded bg-black/8 dark:bg-white/10">
                GIÁ TRỊ: {cs.packageValue}
              </span>
              <span className="opacity-80">{cs.procurementMethod}</span>
            </div>
          </div>

          <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Visual Panel: Switch between Crisp SVG Diagram & Bespoke Editorial Illustration */}
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="sp-bracket opacity-75">[ HÌNH ẢNH &amp; SƠ ĐỒ MINH HỌA ]</span>
                <div className="inline-flex rounded-full border border-[var(--sp-border-strong)] p-0.5 font-tech text-[10px] uppercase">
                  <button
                    type="button"
                    onClick={() => setVisualMode('diagram')}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full transition cursor-pointer ${
                      visualMode === 'diagram' ? 'bg-[var(--sp-fg)] text-[var(--sp-bg)]' : 'opacity-75'
                    }`}
                  >
                    <Layers className="w-3 h-3" />
                    <span>Sơ đồ số liệu</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisualMode('illustration')}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full transition cursor-pointer ${
                      visualMode === 'illustration' ? 'bg-[var(--sp-fg)] text-[var(--sp-bg)]' : 'opacity-75'
                    }`}
                  >
                    <ImageIcon className="w-3 h-3" />
                    <span>Ảnh minh họa</span>
                  </button>
                </div>
              </div>

              <div className="rounded-[6px] overflow-hidden border border-[var(--sp-border)] bg-[#F8F6F0] shadow-sm">
                {visualMode === 'diagram' ? (
                  <div className="p-2">
                    <SchematicDiagram variant={cs.diagramVariant} />
                  </div>
                ) : (
                  <img
                    src={cs.imageUrl}
                    alt={cs.imageCaption}
                    className="w-full h-[270px] sm:h-[300px] object-cover"
                  />
                )}
              </div>
              <p className="font-tech text-[11px] opacity-70">{cs.imageCaption}</p>

              {/* Legal Basis Footnote */}
              <div className="pt-3 border-t border-dotted border-[var(--sp-border-strong)] flex items-start gap-2 text-[12px]">
                <Scale className="w-4 h-4 mt-0.5 shrink-0 opacity-75" />
                <div>
                  <span className="font-tech text-[10px] uppercase tracking-wider opacity-70 block">
                    CĂN CỨ PHÁP LÝ ÁP DỤNG
                  </span>
                  <span className="font-body font-medium">{cs.legalBasis}</span>
                </div>
              </div>
            </div>

            {/* Right Analysis Column: Scenario -> Step-by-Step -> Outcome -> Common Mistake */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <h3 className="font-editorial text-[28px] sm:text-[32px] leading-[1.12] font-medium">
                  {cs.title}
                </h3>
                <p className="font-body text-[14.5px] leading-[1.7] mt-3 opacity-90">
                  <strong className="font-tech text-[11px] uppercase tracking-wider mr-2">
                    [ BỐI CẢNH ]
                  </strong>
                  {cs.scenario}
                </p>
              </div>

              {/* Step-by-Step Breakdown */}
              <div className="divide-y divide-dotted divide-[var(--sp-border-strong)] border-y border-dotted border-[var(--sp-border-strong)]">
                {cs.steps.map((step) => (
                  <div key={step.stepNumber} className="py-3.5 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-tech text-[11px] font-semibold tracking-wider uppercase">
                        {step.stepNumber} — {step.label}
                      </span>
                      {step.formulaOrMetric && (
                        <span className="font-tech text-[10px] px-2 py-0.5 rounded bg-[var(--sp-fg)] text-[var(--sp-bg)]">
                          {step.formulaOrMetric}
                        </span>
                      )}
                    </div>
                    <p className="font-body text-[13.5px] leading-[1.65] opacity-85">{step.detail}</p>
                  </div>
                ))}
              </div>

              {/* Outcome & Mistake Callouts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-[5px] border border-emerald-700/35 bg-emerald-500/10 space-y-1.5">
                  <p className="font-tech text-[10.5px] uppercase tracking-wider flex items-center gap-1.5 font-semibold text-emerald-900 dark:text-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>KẾT LUẬN ĐÚNG LUẬT</span>
                  </p>
                  <p className="font-body text-[13px] leading-[1.6]">{cs.outcome}</p>
                </div>

                <div className="p-4 rounded-[5px] border border-amber-700/35 bg-amber-500/10 space-y-1.5">
                  <p className="font-tech text-[10.5px] uppercase tracking-wider flex items-center gap-1.5 font-semibold text-amber-900 dark:text-amber-200">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>LỖI THƯỜNG MẮC PHẢI</span>
                  </p>
                  <p className="font-body text-[13px] leading-[1.6]">{cs.commonMistake}</p>
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};
