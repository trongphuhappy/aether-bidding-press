export type CoverArtMotif =
  | 'mountains'
  | 'marbled'
  | 'blueprint'
  | 'bridge'
  | 'colonnade'
  | 'botanical';

export type DiagramVariant =
  | 'legal-hierarchy'
  | 'direct-contract-thresholds'
  | 'eprocurement-flow'
  | 'evaluation-scoring'
  | 'over-budget-handling'
  | 'digital-tech-ranking';

export type LegalValidityStatus = 'active' | 'upcoming' | 'amended' | 'superseded';

export interface BookTheme {
  /** Base surface color for header / top stage */
  surfaceBg: string;
  /** Primary foreground ink */
  surfaceFg: string;
  /** Foil gradient stops from hero to colophon */
  foilStops: [string, string, string, string];
  /** Hardcover top foil tint */
  coverBg: string;
  /** Hardcover graphic ink */
  coverInk: string;
  /** Hardcover accent color (ribbon, badge, spine rule) */
  coverAccent: string;
  /** Spine background */
  spineBg: string;
  /** Spine typography ink */
  spineInk: string;
  /** Cover vector motif overlay */
  motif: CoverArtMotif;
  /** Whether the book default surface is dark */
  isDarkDefault?: boolean;
}

export interface LegalCitation {
  code: string;
  title: string;
  article: string;
  effectiveDate: string;
  status: LegalValidityStatus;
}

export interface LegalDiffItem {
  topic: string;
  previousRule: string;
  currentRule: string;
  upcoming2027Rule?: string;
  legalBasis: string;
  practicalImpact: string;
}

export interface ChapterSection {
  heading: string;
  body: string;
  bulletPoints?: string[];
  callout?: {
    label: string;
    content: string;
    tone: 'law' | 'warning' | 'tip';
  };
}

export interface Chapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  readingMinutes: number;
  summary: string;
  keyTakeaways: string[];
  sections: ChapterSection[];
  legalCitations: LegalCitation[];
  legalDiffs?: LegalDiffItem[];
}

export interface CaseStudyStep {
  stepNumber: string;
  label: string;
  detail: string;
  formulaOrMetric?: string;
}

export interface CaseStudy {
  id: string;
  code: string;
  title: string;
  category: string;
  packageValue: string;
  procurementMethod: string;
  scenario: string;
  imageUrl: string;
  imageCaption: string;
  diagramVariant: DiagramVariant;
  steps: CaseStudyStep[];
  outcome: string;
  commonMistake: string;
  legalBasis: string;
}

export interface VideoResource {
  id: string;
  title: string;
  channel: string;
  duration: string;
  topicTag: string;
  description: string;
  keyTakeaways: string[];
  url: string;
  portalUrl?: string;
  portalLabel?: string;
}

export interface QuizQuestion {
  id: string;
  bookId: string;
  chapterNumber: string;
  difficulty: 'basic' | 'intermediate' | 'advanced';
  scenarioContext?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  legalCitation: string;
}

export interface BookEndorsement {
  role: string;
  source: string;
  quote: string;
  highlightTag: string;
}

export interface BookColophon {
  edition: string;
  lastLegalSync: string;
  pageCount: number;
  wordCount: string;
  difficulty: string;
  legalBasisList: string[];
  learningModules: string[];
  changelog: string[];
  galleryLabels: string[];
}

export interface Book {
  id: string;
  slug: string;
  volumeNumber: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  editionBadge: string;
  editorByline: string;
  description: string[];
  aboutScope: string;
  plateImageUrl: string;
  theme: BookTheme;
  legalCitations: LegalCitation[];
  chapters: Chapter[];
  caseStudies: CaseStudy[];
  videos: VideoResource[];
  quizQuestions: QuizQuestion[];
  endorsements: BookEndorsement[];
  colophon: BookColophon;
}
