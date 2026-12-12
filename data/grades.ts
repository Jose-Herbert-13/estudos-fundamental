export const gradeKeys = ["1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;
export type Grade = (typeof gradeKeys)[number];

export const stages = [
  { key: "anos-iniciais", name: "Anos iniciais", range: "1º ao 5º ano", grades: gradeKeys.slice(0, 5) },
  { key: "anos-finais", name: "Anos finais", range: "6º ao 9º ano", grades: gradeKeys.slice(5) },
];

export const grades: Record<Grade, { description: string; highlights: string }> = {
  "1": { description: "Primeiras leituras, contagem e descobertas sobre o nosso dia a dia.", highlights: "Letras e contagem" },
  "2": { description: "Leia recados, pratique somas e descubra como as plantas crescem.", highlights: "Leitura e adição" },
  "3": { description: "Leia histórias, resolva problemas de multiplicação e explore o mundo ao seu redor.", highlights: "Histórias e multiplicação" },
  "4": { description: "Investigue pistas nos textos, pratique operações e estude as cadeias alimentares.", highlights: "Textos e operações" },
  "5": { description: "Compare informações, trabalhe com números decimais e siga o caminho da água.", highlights: "Informação e decimais" },
  "6": { description: "Forme opiniões com argumentos, calcule com frações e estude sociedades antigas.", highlights: "Argumentação e frações" },
  "7": { description: "Analise notícias, compare proporções e conheça a diversidade dos biomas brasileiros.", highlights: "Notícias e proporções" },
  "8": { description: "Avalie fontes, resolva sistemas e entenda transformações do mundo contemporâneo.", highlights: "Fontes e sistemas" },
  "9": { description: "Compare pontos de vista, trabalhe com funções e explique fenômenos com modelos científicos.", highlights: "Pontos de vista e funções" },
};

export function isGrade(value: string): value is Grade {
  return Object.hasOwn(grades, value);
}

export function gradeLabel(grade: Grade) {
  return `${grade}º ano`;
}
