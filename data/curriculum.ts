import { gradeKeys, type Grade } from "@/data/grades";
import { subjectCodes, type Subject } from "@/data/lesson-builder";
import { legacyLessons } from "@/data/legacy-lessons";
import { languageLessons } from "@/data/language-lessons";
import { mathLessons } from "@/data/math-lessons";
import { scienceLessons } from "@/data/science-lessons";
import { geographyLessons, historyLessons } from "@/data/humanities-lessons";
import { mathFoundation } from "@/data/math-foundation";
import { mathUnits } from "@/data/math-units";
import { portugueseUnits, englishUnits } from "@/data/language-units";
import { scienceUnits } from "@/data/science-units";
import { geographyUnits, historyUnits } from "@/data/humanities-units";
import { artsUnits } from "@/data/arts-units";
import { physicalEducationUnits } from "@/data/physical-education-units";
import { mathematicsCurriculum } from "@/data/math-curriculum";
import { portugueseCurriculum } from "@/data/portuguese-curriculum";
import { scienceCurriculum } from "@/data/science-curriculum";
import { geographyCurriculum } from "@/data/geography-curriculum";
import { historyCurriculum } from "@/data/history-curriculum";
import { artsCurriculum, englishCurriculum, physicalEducationCurriculum } from "@/data/languages-curriculum";
import { moduleExercises } from "@/data/module-exercises";
import type { Difficulty, Topic } from "@/types/question";

export type { Subject, Topic };

export const subjects = {
  portugues: { name: "Português", description: "Leia, escreva e investigue como os textos constroem sentidos." },
  matematica: { name: "Matemática", description: "Resolva problemas com números, formas, medidas e relações." },
  ciencias: { name: "Ciências", description: "Observe o mundo, compare evidências e explique o que acontece." },
  geografia: { name: "Geografia", description: "Leia mapas e entenda como as pessoas transformam os lugares." },
  historia: { name: "História", description: "Use fontes para entender o tempo e as mudanças na sociedade." },
  ingles: { name: "Inglês", description: "Leia mensagens, descubra vocabulário e pratique situações do cotidiano." },
  arte: { name: "Arte", description: "Crie, observe e interprete imagens, sons, cenas e movimentos." },
  educacao_fisica: { name: "Educação Física", description: "Explore brincadeiras, esportes e práticas corporais com participação e cuidado." },
} satisfies Record<Subject, { name: string; description: string }>;

const subjectKeys = Object.keys(subjects) as Subject[];

export const levels = {
  facil: { name: "Fácil", description: "Comece pelo básico." },
  medio: { name: "Médio", description: "Pratique com novos exemplos." },
  dificil: { name: "Difícil", description: "Junte o que aprendeu para resolver desafios." },
} satisfies Record<Difficulty, { name: string; description: string }>;

const levelKeys = Object.keys(levels) as Difficulty[];

const mathBaseUnits: Record<Grade, [string, string]> = {
  "1": ["Números", "Números"],
  "2": ["Números", "Números"],
  "3": ["Números", "Grandezas e medidas"],
  "4": ["Números", "Grandezas e medidas"],
  "5": ["Números", "Grandezas e medidas"],
  "6": ["Números", "Geometria"],
  "7": ["Números", "Álgebra"],
  "8": ["Álgebra", "Probabilidade e estatística"],
  "9": ["Álgebra", "Geometria"],
};

function assignUnits(topics: Topic[], units: readonly string[]) {
  return topics.map((topic, index) => ({ ...topic, unit: units[index] ?? topic.unit }));
}

const scienceBaseUnits: Record<Grade, string> = {
  "1": "Vida e evolução",
  "2": "Vida e evolução",
  "3": "Matéria e energia",
  "4": "Vida e evolução",
  "5": "Matéria e energia",
  "6": "Matéria e energia",
  "7": "Vida e evolução",
  "8": "Matéria e energia",
  "9": "Vida e evolução",
};

function physicalEducationBlock(grade: Grade): keyof typeof physicalEducationCurriculum {
  const year = Number(grade);
  if (year <= 2) return "first";
  if (year <= 5) return "middle";
  if (year <= 7) return "junior";
  return "senior";
}

const catalog = Object.fromEntries(gradeKeys.map((grade) => [grade, {
  portugues: [
    ...(grade === "4" ? assignUnits(legacyLessons.portugues, ["Análise linguística", "Análise linguística", "Leitura"]) : []),
    ...assignUnits(languageLessons.portugues[grade], grade === "1" || grade === "2"
      ? ["Análise linguística", "Leitura"]
      : ["Leitura", "Análise linguística"]),
    ...portugueseUnits[grade],
    ...portugueseCurriculum[grade],
  ],
  matematica: [
    ...(grade === "4" ? assignUnits(legacyLessons.matematica, ["Números", "Números", "Grandezas e medidas"]) : []),
    ...assignUnits(mathLessons[grade], mathBaseUnits[grade]),
    ...mathUnits[grade],
    ...(mathFoundation[grade] ?? []),
    ...mathematicsCurriculum[grade],
  ],
  ciencias: [...assignUnits(scienceLessons[grade], [scienceBaseUnits[grade]]), ...scienceUnits[grade], ...scienceCurriculum[grade]],
  geografia: [...geographyLessons[grade], ...geographyUnits[grade], ...geographyCurriculum[grade]],
  historia: [...historyLessons[grade], ...historyUnits[grade], ...historyCurriculum[grade]],
  ingles: [...(languageLessons.ingles[grade] ?? []), ...(englishUnits[grade] ?? []), ...(englishCurriculum[grade] ?? [])],
  arte: [
    ...artsUnits[grade],
    ...(Number(grade) <= 5 ? artsCurriculum.early : artsCurriculum.late),
  ],
  educacao_fisica: [
    ...physicalEducationUnits[grade],
    ...physicalEducationCurriculum[physicalEducationBlock(grade)],
  ],
}])) as Record<Grade, Record<Subject, Topic[]>>;

const moduleCatalog = Object.fromEntries(gradeKeys.map((grade) => [grade,
  Object.fromEntries(subjectKeys.map((subject) => [subject, moduleExercises(grade, subject, catalog[grade][subject])]))
])) as Record<Grade, Record<Subject, Topic[]>>;

export function isSubject(value: string): value is Subject {
  return Object.hasOwn(subjectCodes, value);
}

export function isDifficulty(value: string): value is Difficulty {
  return Object.hasOwn(levels, value);
}

export function getSubjects(grade: Grade): Subject[] {
  return subjectKeys.filter((subject) => catalog[grade][subject].length > 0);
}

export function getTopics(grade: Grade, subject: Subject) {
  return [...catalog[grade][subject], ...moduleCatalog[grade][subject]];
}

export function getTopic(grade: Grade, subject: Subject, slug: string) {
  return getTopics(grade, subject).find((topic) => topic.slug === slug);
}

export function getLevels(topic: Topic) {
  const present = new Set(topic.questions.map(({ difficulty }) => difficulty));
  return levelKeys.filter((level) => present.has(level));
}

export function yearPath(grade: Grade) {
  return `/ano/${grade}`;
}

export function subjectPath(grade: Grade, subject: Subject) {
  return `${yearPath(grade)}/${subject}`;
}

export function topicPath(grade: Grade, subject: Subject, slug: string) {
  return `${subjectPath(grade, subject)}/${slug}`;
}

export function activityPath(grade: Grade, subject: Subject, slug: string, level: Difficulty) {
  return `${topicPath(grade, subject, slug)}/${level}`;
}

export function progressKey(grade: Grade, subject: Subject, topic: Topic, level: Difficulty) {
  // Keep the storage keys of the original 4th-grade activities.
  if (grade === "4" && topic.questions[0]?.id <= 180) {
    return `/play/${subject}/${topic.slug}/${level}`;
  }
  return activityPath(grade, subject, topic.slug, level);
}

export const activities = gradeKeys.flatMap((grade) =>
  getSubjects(grade).flatMap((subject) =>
    getTopics(grade, subject).flatMap((topic) =>
      getLevels(topic).map((difficulty) => ({
        grade,
        subject,
        topic,
        difficulty,
        path: activityPath(grade, subject, topic.slug, difficulty),
        key: progressKey(grade, subject, topic, difficulty),
      })),
    ),
  ),
);

export const questionIndex = Object.fromEntries(
  activities.flatMap((activity) =>
    activity.topic.questions.filter(({ difficulty }) => difficulty === activity.difficulty).map((question) => [
      question.id,
      { grade: activity.grade, subject: activity.subject, hint: activity.topic.hint, question },
    ]),
  ),
);

