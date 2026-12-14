export type Difficulty = "facil" | "medio" | "dificil";

export interface Question {
  id: number;
  statement: string;
  options: string[];
  correctAnswer: number;
  difficulty: Difficulty;
}

export interface StudyQuestion extends Question {
  explanation: string;
}

export interface Topic {
  slug: string;
  name: string;
  description: string;
  lesson: string;
  example: string;
  hint: string;
  questions: StudyQuestion[];
  unit?: string;
  practice?: string;
  moduleSection?: { parent: string; section: number };
  module?: {
    sections: { title: string; content: string }[];
    application: { prompt: string; model: string };
  };
}

export interface PracticeQuestion extends StudyQuestion {
  hint: string;
  spokenPassageLanguage?: string;
}
