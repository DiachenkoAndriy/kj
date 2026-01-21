export interface Fact {
  id: number;
  title: string;
  content: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // Index of the correct option
}

export interface Activity {
  id: number;
  title: string;
  description: string;
  steps?: string[];
}

export interface ImageResource {
  url: string;
  caption: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export enum Section {
  INTRO = 'INTRO',
  TIMELINE = 'TIMELINE',
  HISTORY = 'HISTORY',
  FACTS = 'FACTS',
  GLOSSARY = 'GLOSSARY',
  ACTIVITIES = 'ACTIVITIES',
  QUIZ = 'QUIZ',
}