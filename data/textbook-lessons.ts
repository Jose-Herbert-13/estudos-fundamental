import { getTextbookCase } from "@/data/textbook-cases";
import type { TextbookLesson } from "@/data/textbook";
import type { Topic } from "@/types/question";

type Chapter = NonNullable<Topic["module"]>["sections"][number];

const common = new Set(
  "a ao aos as da das de do dos e em entre na nas no nos o os ou para por que se são ser um uma uns umas com sem como cada mais mesmo pode podem duas dois usar use você esse essa isso pelo pela pelo depois fazer fazendo quando antes".split(" "),
);

function words(text: string) {
  return new Set((text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").match(/[a-z]{4,}/g) ?? [])
    .filter((word) => !common.has(word))
    .map((word) => word.replace(/(?:oes|es|s)$/, "")));
}

function divide(text: string) {
  return text.split(/(?<=[.!?])\s+(?=[\p{Lu}\p{N}‘“])|;\s+/u)
    .filter((paragraph) => paragraph.length > 12);
}

function capitalize(text: string) {
  return text.charAt(0).toLocaleUpperCase("pt-BR") + text.slice(1);
}

function sentence(text: string) {
  const fragment = capitalize(text.trim()).replace(/;$/, "");
  return /[.!?…”’]$/u.test(fragment) ? fragment : `${fragment}.`;
}

function relatedScenarios(chapter: Chapter, topics: Topic[]) {
  const title = words(chapter.title);
  const content = words(chapter.content);
  return topics.flatMap((topic) => topic.questions.map((question) => {
    const terms = words(`${question.statement} ${question.explanation}`);
    const titleHits = [...title].filter((term) => terms.has(term)).length;
    const chapterHits = [...content].filter((term) => terms.has(term)).length;
    return { question, score: titleHits * 4 + chapterHits, chapterHits, titleHits };
  }))
    .filter(({ chapterHits, titleHits }) => titleHits >= 2 || (titleHits >= 1 && chapterHits >= 2))
    .sort((first, second) => second.score - first.score)
    .map(({ question }) => question);
}

function readApplication(situation: string, connection: string) {
  return [
    sentence(situation),
    sentence(connection),
  ];
}

function pairedReading(chapter: Chapter): [TextbookLesson, TextbookLesson] {
  const details = divide(chapter.content);
  const first = sentence(details[0] ?? chapter.content);
  const second = sentence(details[1] ?? chapter.content);
  const later = details.slice(2).map(sentence);
  const facts = [second, ...later];
  const overview: TextbookLesson = [
    "Ideias principais",
    first,
    "Como ligar a primeira ideia do capítulo à situação descrita?",
    readApplication(first, facts.join(" ")),
    "Explique a primeira ideia com suas palavras. Cite uma informação da leitura para justificar.",
    `Uma resposta pode partir desta relação. ${first} ${second}`,
  ];
  const application: TextbookLesson = [
    "Relações e aplicação",
    facts.join(" "),
    "Como usar essas informações juntas para explicar o assunto?",
    readApplication(second, (later.length ? later : [first]).join(" ")),
    "Imagine que um colega só leu a primeira ideia deste capítulo. Que informação você acrescentaria para completar a explicação?",
    `Acrescente uma relação ou um detalhe relevante, como este. ${facts.join(" ")}`,
  ];

  return [overview, application];
}

export function buildTextbookLessons(chapter: Chapter, module: string, index: number, quickLessons: Topic[]): TextbookLesson[] {
  const [overview, application] = pairedReading(chapter);
  const [worked, practice] = relatedScenarios(chapter, quickLessons);
  const row = getTextbookCase(module, index);
  const ideas = chapter.title.split(/,\s*|\s+e\s+(?=\p{L})/u);

  if (ideas.length > 1) {
    overview[0] = capitalize(ideas[0]);
    application[0] = capitalize(ideas.slice(1).join(", "));
  }

  if (worked) {
    application[2] = worked.statement.replaceAll("\n", " ");
    application[3] = [worked.explanation, `Resposta. ${worked.options[worked.correctAnswer]}`];
  }
  if (practice) {
    application[4] = practice.statement.replaceAll("\n", " ");
    application[5] = `${practice.options[practice.correctAnswer]}. ${practice.explanation}`;
  }

  if (row) {
    const [name, example, method, task, solution] = row;
    if (overview[0] === name) overview[0] = "Ideias principais";
    const steps = divide(method).map(sentence);
    return [
      overview,
      [name, application[1], example, steps.length > 1 ? steps : [application[1], method], task, solution],
    ];
  }

  return [overview, application];
}
