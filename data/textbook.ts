import { buildTextbookLessons } from "@/data/textbook-lessons";
import type { Topic } from "@/types/question";
import { fourthGradeArtsChapters, fourthGradePhysicalEducationChapters } from "@/data/fourth-grade-arts-chapters";
import { fourthGradeGeographyChapters, fourthGradeHistoryChapters } from "@/data/fourth-grade-humanities-chapters";
import { fourthGradeMathChapters } from "@/data/fourth-grade-math-chapters";
import { fourthGradePortugueseChapters } from "@/data/fourth-grade-portuguese-chapters";
import { fourthGradeScienceChapters } from "@/data/fourth-grade-science-chapters";
import type { Grade } from "@/data/grades";
import type { Subject } from "@/data/lesson-builder";

export type TextbookLesson = [
  title: string,
  explanation: string,
  example: string,
  steps: string[],
  exercise: string,
  solution: string,
];

export type Textbook = Record<string, Record<string, TextbookLesson[]>>;

const fourthGradeBooks: Partial<Record<Subject, Textbook>> = {
  matematica: fourthGradeMathChapters,
  ciencias: fourthGradeScienceChapters,
  portugues: fourthGradePortugueseChapters,
  geografia: fourthGradeGeographyChapters,
  historia: fourthGradeHistoryChapters,
  arte: fourthGradeArtsChapters,
  educacao_fisica: fourthGradePhysicalEducationChapters,
};

export function getChapterLessons(
  grade: Grade, subject: Subject, module: string,
  chapter: { title: string; content: string }, index: number, quickLessons: Topic[],
): TextbookLesson[] {
  const sharedBlock = subject === "arte" || subject === "educacao_fisica";
  const authored = grade === "4" || sharedBlock ? fourthGradeBooks[subject]?.[module]?.[chapter.title] : undefined;
  return authored ?? buildTextbookLessons(chapter, module, index, quickLessons);
}
