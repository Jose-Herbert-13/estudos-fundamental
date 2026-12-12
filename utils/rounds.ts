import type { Question } from "@/types/question";
import { shuffle, shuffleQuestion } from "@/utils/shuffleQuestion";

export const roundSize = 5;

export function drawQuestions<T extends Question>(pool: T[]) {
  return shuffle(pool).slice(0, roundSize).map(shuffleQuestion);
}

export function splitStatement(statement: string) {
  const [firstLine, ...rest] = statement.split("\n");
  if (!rest.length) return { prompt: statement };
  return {
    passage: firstLine.replace(/^Leia: "/, "").replace(/"$/, ""),
    prompt: rest.join(" ").trim(),
  };
}
