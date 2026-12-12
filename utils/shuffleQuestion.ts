import type { Question } from "@/types/question";

export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function shuffleQuestion<T extends Question>(question: T): T {
  const options = shuffle(question.options.map((text, index) => ({
    text,
    correct: index === question.correctAnswer,
  })));

  return {
    ...question,
    options: options.map((option) => option.text),
    correctAnswer: options.findIndex((option) => option.correct),
  };
}
