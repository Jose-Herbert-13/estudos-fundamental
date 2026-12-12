import type { Grade } from "@/data/grades";
import { makeTopic, type Exercise, type Subject } from "@/data/lesson-builder";
import type { Topic } from "@/types/question";

export type UnitPlan = [
  code: number,
  slug: string,
  title: string,
  unit: string,
  objective: string,
  lesson: string,
  example: string,
  hint: string,
  exercises: Exercise[],
  practice?: string,
];

export function createUnits(grade: Grade, subject: Subject, plans: UnitPlan[]) {
  return plans.map(([code, slug, title, unit, objective, lesson, example, hint, exercises, practice]) => ({
    ...makeTopic(grade, subject, code, slug, title, objective, lesson, example, hint, exercises),
    unit,
    practice,
  }));
}

export function planSubject(subject: Subject, plans: Record<Grade, UnitPlan[]>): Record<Grade, Topic[]> {
  return Object.fromEntries(Object.entries(plans).map(([grade, plan]) => [
    grade, createUnits(grade as Grade, subject, plan),
  ])) as Record<Grade, Topic[]>;
}
