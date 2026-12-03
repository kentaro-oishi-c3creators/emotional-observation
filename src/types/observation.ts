export type SkinId = "gallery" | "journal" | "observatory" | "playful";

export type EmotionStream =
  | "boundary"
  | "friction"
  | "curiosity"
  | "playfulness"
  | "decision"
  | "margin";

export interface SkinMeta {
  id: SkinId;
  name: string;
  japaneseName: string;
  tagline: string;
  description: string;
  previewSwatches: [string, string, string];
}

export interface StreamMeta {
  id: EmotionStream;
  label: string;
  englishLabel: string;
  description: string;
  dotColor: string;
  badgeClass: string;
}

export interface LexiconRef {
  term: string;
  slug: string;
}

export interface ObservationChapter {
  id: string;
  code: string;
  periodLabel: string;
  title: string;
  subtitle: string;
  sourceNote: string;
  coexistenceSummary: string;
}

export interface ObservationScene {
  id: string;
  code: string;
  chapterId: string;
  dateLabel: string;
  sortPeriod: string;
  sortOrder: number;
  title: string;
  streams: EmotionStream[];
  reactionBadges: string[];
  rawQuotes: string[];
  contextSummary: string;
  observationNote: string;
  aiCompanionLens: string;
  unresolvedQuestion?: string;
  relatedLexiconTerms?: LexiconRef[];
  tags: string[];
  isLocalDraft?: boolean;
}

export interface ReflectionPattern {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  ahaStatement: string;
  description: string;
  evidenceSceneIds: string[];
  openPrompt: string;
}

export interface CharterPrinciple {
  id: string;
  number: string;
  title: string;
  description: string;
}
