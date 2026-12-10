export type SceneId =
  | 'cover'
  | 'hook'
  | 'timeline'
  | 'c1'
  | 'c2'
  | 'c3'
  | 'c4'
  | 'c5'
  | 'c6'
  | 'game'
  | 'ai'
  | 'end';

export type PresentationMode = 'presentation' | 'research';
export type DurationMode = '25m' | '40m';

export interface SourceRef {
  id: string;
  label: string;
  url: string;
  note?: string;
}

export interface HistoricalImage {
  id: string;
  src?: string;
  sourceUrl: string;
  caption: string;
  alt: string;
  kind: 'archive' | 'artifact' | 'site' | 'diagram' | 'illustration';
  rights: 'verified' | 'review-required';
  credit: string;
  diagramKey?: 'ww2-context' | 'army-1944' | 'declaration';
}

export interface HistoricalEvent {
  id: string;
  dateLabel: string;
  sortOrder: number;
  majorId: string;
  chapterId: 'c1' | 'c2' | 'c3' | 'c4' | 'c5';
  title: string;
  bullets: string[];
  research: string;
  significance: string;
  sourceIds: string[];
  imageIds: string[];
}

export interface MajorMilestone {
  id: string;
  label: string;
  sublabel: string;
  chapterId: 'c1' | 'c2' | 'c3' | 'c4' | 'c5';
  defaultEventId: string;
}

export interface ComparisonRow {
  criteria?: string;
  left: string;
  right: string;
}

export interface LessonRow {
  lesson: string;
  modernContext: string;
  studentAction: string;
}

export interface Chapter {
  id: 'c1' | 'c2' | 'c3' | 'c4' | 'c5' | 'c6';
  number: number;
  presenter: string;
  studentId: string;
  title: string;
  subtitle: string;
  durationSeconds: number;
  extendedDurationSeconds: number;
  eventIds: string[];
  slideBullets: string[];
  significanceSummary?: string;
  researchSections: { heading: string; body: string }[];
  notes: string;
  transition: string;
  imageIds: string[];
  sourceIds: string[];
  comparison?: {
    title: string;
    leftHeader: string;
    rightHeader: string;
    hasCriteria?: boolean;
    rows: ComparisonRow[];
  };
  lessons?: LessonRow[];
}

export interface Question {
  id: string;
  number: number;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  sourceIds: string[];
  inShortSet: boolean;
}

export interface AIUsageEntry {
  tool: string;
  purpose: string;
  output: string;
  verifier: string;
  source: string;
  status: string;
}
