import type { Grade } from "@/data/grades";
import type { Topic } from "@/types/question";

export type ModulePlan = [
  slug: string,
  name: string,
  unit: string,
  description: string,
  sections: [title: string, explanation: string][],
  practice: [task: string, workedExample: string],
];

export function studyModules(plans: Record<Grade, ModulePlan[]>) {
  return Object.fromEntries(Object.entries(plans).map(([grade, modules]) => [grade, buildModules(modules)])) as Record<Grade, Topic[]>;
}

export function buildModules(plans: ModulePlan[]): Topic[] {
  return plans.map(([slug, name, unit, description, sections, [prompt, model]]) => ({
    slug,
    name,
    unit,
    description,
    lesson: "",
    example: "",
    hint: "",
    questions: [],
    module: {
      sections: sections.map(([title, content]) => ({ title, content })),
      application: { prompt, model },
    },
  }));
}
