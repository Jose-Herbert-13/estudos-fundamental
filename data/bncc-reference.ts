import reference from "@/data/bncc-reference.json";
import type { Grade } from "@/data/grades";
import type { Subject } from "@/data/lesson-builder";

export const officialBncc = "https://basenacionalcomum.mec.gov.br/images/BNCC_20dez_site.pdf";

const subjects = {
  portugues: "LP",
  matematica: "MA",
  ciencias: "CI",
  geografia: "GE",
  historia: "HI",
  ingles: "LI",
  arte: "AR",
  educacao_fisica: "EF",
} satisfies Record<Subject, string>;

type SkillRow = [
  code: string,
  grades: number[],
  groups: string[],
  practice: string | null,
  objects: string[],
  goal: string,
  page: number,
];

const terms: Record<string, string> = reference.terms;
const rows = reference.skills as SkillRow[];

type Goal = { code: string; goal: string; page: number };
type KnowledgeObject = { name: string; goals: Map<string, Goal> };
type CurriculumGroup = { name: string; objects: Map<string, KnowledgeObject> };

export function getCurriculumReference(grade: Grade, subject: Subject) {
  const grouped = new Map<string, CurriculumGroup>();
  for (const [code, grades, groups, practice, objects, goal, page] of rows) {
    if (code.slice(4, 6) !== subjects[subject] || !grades.includes(Number(grade))) continue;

    for (const group of groups) {
      const key = practice ? `${group}/${practice}` : group;
      const name = practice ? `${terms[group]} · ${terms[practice]}` : terms[group];
      const section = grouped.get(key) ?? { name, objects: new Map<string, KnowledgeObject>() };

      for (const object of objects) {
        const entry = section.objects.get(object) ?? { name: terms[object], goals: new Map<string, Goal>() };
        entry.goals.set(code, { code, goal, page });
        section.objects.set(object, entry);
      }
      grouped.set(key, section);
    }
  }

  return [...grouped].map(([id, { name, objects }]) => ({
    id,
    name,
    objects: [...objects].map(([id, { name, goals }]) => ({ id, name, goals: [...goals.values()] })),
  }));
}
