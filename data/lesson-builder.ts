import type { Grade } from "@/data/grades";
import type { Difficulty, Topic } from "@/types/question";

export const subjectCodes = {
  portugues: 1,
  matematica: 2,
  ciencias: 3,
  geografia: 4,
  historia: 5,
  ingles: 6,
  arte: 7,
  educacao_fisica: 8,
};
export type Subject = keyof typeof subjectCodes;

export type Exercise = [
  prompt: string,
  answer: string,
  alternativeOne: string,
  alternativeTwo: string,
  alternativeThree: string,
  explanation: string,
];

export function makeTopic(
  grade: Grade,
  subject: Subject,
  code: number,
  slug: string,
  name: string,
  description: string,
  lesson: string,
  example: string,
  hint: string,
  exercises: Exercise[],
  difficulties?: Difficulty[],
): Topic {
  const startId = Number(grade) * 10000 + subjectCodes[subject] * 1000 + code * 100;
  return {
    slug,
    name,
    description,
    lesson,
    example,
    hint,
    questions: exercises.map(([statement, answer, first, second, third, explanation], index) => ({
      id: startId + index + 1,
      statement,
      options: [answer, first, second, third],
      correctAnswer: 0,
      difficulty: difficulties?.[index] ?? "facil",
      explanation,
    })),
  };
}
