import { fourthGradeLessonQuestions } from "@/data/fourth-grade-lesson-questions";
import { fourthGradeMathExamples } from "@/data/fourth-grade-math-practice";
import type { Grade } from "@/data/grades";
import type { Subject } from "@/data/lesson-builder";
import type { StudyQuestion, Topic } from "@/types/question";

const stopWords = new Set("a à ao aos as às o os e é de da das do dos em no na nos nas um uma uns umas por para com sem que se ou até são foi ser tem têm há pode podem entre mais como cada dois duas mesmo mesma seu sua seus suas isso outro outra sobre pelo pela exemplo".split(" "));
const word = /[\p{L}\p{N}]+(?:[.,][\p{N}]+)*/gu;
const normalize = (value: string) => value.toLocaleLowerCase("pt-BR");
const isNumber = (value: string) => /^\d/.test(value);

function questionId(key: string) {
  let hash = 2166136261;
  for (const char of key) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return 1_000_000 + (hash >>> 0);
}

function terms(text: string) {
  return [...text.matchAll(word)].filter(([value]) =>
    isNumber(value) || (value.length >= 3 && !stopWords.has(normalize(value))),
  );
}

export function moduleExercises(grade: Grade, subject: Subject, modules: Topic[]) {
  const alternatives = [...new Set(modules.flatMap(({ module }) =>
    module?.sections.flatMap(({ content }) => terms(content).map(([value]) => normalize(value))) ?? [],
  ))];

  return modules.flatMap(({ slug, module }) => module?.sections.map(({ title, content }, section) => {
    const sectionSlug = `${slug}--assunto-${section + 1}`;
    const facts = content.split(/(?<=[.!?])\s+(?=[\p{Lu}\p{N}‘“])/u);
    const candidates = facts.map((fact) => {
      const words = terms(fact);
      // Alternate through the text so the bank exercises different facts within the subsection.
      return words.filter(([value]) => isNumber(value) || value.length >= 4).map((token, index) => ({ fact, token, index }));
    });
    const ordered = candidates.flat().sort((a, b) => a.index - b.index);
    const reading = ordered.slice(0, 14).map(({ fact, token }): StudyQuestion => {
      const [answer] = token;
      const offset = token.index;
      const prefix = fact.slice(0, offset);
      const suffix = fact.slice(offset + answer.length);
      const numeric = isNumber(answer);
      const available = alternatives.filter((item) => {
        if (item === normalize(answer) || isNumber(item) !== numeric) return false;
        return numeric ? item.includes(",") === answer.includes(",") : !normalize(fact).includes(item);
      });
      const near = available.filter((item) => numeric || item.slice(-1) === normalize(answer).slice(-1));
      const preferred = (near.length >= 3 ? near : available).sort((a, b) =>
        Math.abs(a.length - answer.length) - Math.abs(b.length - answer.length),
      ).slice(0, 12);
      const id = questionId(`${grade}/${subject}/${sectionSlug}/${prefix}[${answer}]${suffix}`);
      const start = id % Math.max(1, preferred.length);
      const parts = [...preferred.slice(start), ...preferred.slice(0, start)];
      const options = numeric && parts.length < 3
        ? [answer, ...[1, 2, 3].map((step) => String(Number(answer.replaceAll(".", "").replace(",", ".")) + step).replace(".", ","))]
        : [answer, ...parts.slice(0, 3).map((item) => {
          const capitalized = answer[0] !== normalize(answer[0]);
          return capitalized ? item[0].toLocaleUpperCase("pt-BR") + item.slice(1) : item;
        })];
      return {
        id,
        statement: `Qual palavra ou número completa o trecho da aula? ${prefix}___${suffix}`,
        options,
        correctAnswer: 0,
        difficulty: "facil",
        explanation: fact,
      };
    });

    const applications: StudyQuestion[] = grade === "4" && subject === "matematica"
      ? fourthGradeMathExamples(slug, section).map(([statement, answer, errors, explanation]) => ({
        id: questionId(`${grade}/${subject}/${sectionSlug}/${statement}`),
        statement,
        options: [answer, ...errors].map(String),
        correctAnswer: 0,
        difficulty: "facil",
        explanation,
      }))
      : [];

    const scenario = grade === "4" ? fourthGradeLessonQuestions[slug]?.[section] : undefined;
    if (scenario) {
      const [statement, answer, ...remaining] = scenario;
      const [first, second, third, explanation] = remaining;
      applications.push({
        id: questionId(`${grade}/${subject}/${sectionSlug}/${statement}`),
        statement,
        options: [answer, first, second, third],
        correctAnswer: 0,
        difficulty: "facil",
        explanation,
      });
    }

    return {
      slug: sectionSlug,
      name: title,
      unit: "Prática dos módulos",
      description: `Revise o assunto ${title}.`,
      lesson: content,
      example: "",
      hint: "Pense no significado da frase e relembre os exemplos da aula.",
      questions: [...reading, ...applications],
      moduleSection: { parent: slug, section: section + 1 },
    } satisfies Topic;
  }) ?? []);
}
