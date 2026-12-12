import { questions } from "@/data/questions";
import { explanations } from "@/data/explanations";
import type { Topic } from "@/types/question";

const subjects = {
  portugues: {
    name: "Português",
    description: "Leia, descubra como as palavras funcionam e investigue as pistas de um texto.",
    topics: [
      {
        slug: "ortografia",
        name: "Ortografia",
        description: "Letras, sílabas, acentos e a escrita das palavras.",
        lesson: "Separe a palavra em sílabas e fale devagar para descobrir qual parte soa mais forte. Para conferir a escrita, compare com outras palavras da mesma família.",
        example: "Em ca-fé, a última sílaba é a mais forte. Em ca-sa, a mais forte é a penúltima.",
        hint: "Leia cada palavra devagar. Compare as letras, os acentos e o som de cada sílaba.",
      },
      {
        slug: "classes_gramaticais",
        name: "Classes gramaticais",
        description: "Saiba o que cada palavra faz na frase.",
        lesson: "Substantivos dão nome a seres, lugares, objetos e sentimentos. Adjetivos descrevem esses nomes. Verbos podem indicar ações e dizer quando elas acontecem.",
        example: "Em “A gata curiosa pulou”, gata dá o nome, curiosa descreve a gata e pulou diz o que ela fez.",
        hint: "Tente usar a palavra em uma frase. Veja se ela dá um nome, descreve algo, indica uma ação ou cumpre outro papel.",
      },
      {
        slug: "interpretacao",
        name: "Interpretação de texto",
        description: "Encontre informações e descubra o que o texto sugere.",
        lesson: "Leia a pergunta e volte ao texto para procurar pistas. Algumas respostas aparecem na própria frase. Outras pedem que você junte pistas para tirar uma conclusão.",
        example: "“Bia voltou com o guarda-chuva pingando.” A frase sugere que choveu. A pista é a palavra “pingando”.",
        hint: "Volte ao trecho e procure uma palavra ou ação que ajude a justificar sua escolha.",
      },
    ],
  },
  matematica: {
    name: "Matemática",
    description: "Brinque com números, resolva contas e descubra como medir o mundo.",
    topics: [
      {
        slug: "numeros",
        name: "Números",
        description: "Compare, ordene e descubra o valor de cada algarismo.",
        lesson: "Em um número, o lugar de cada algarismo muda seu valor. Da direita para a esquerda vêm as unidades, dezenas, centenas e unidades de milhar.",
        example: "Em 2.345, o 2 vale 2.000, o 3 vale 300, o 4 vale 40 e o 5 vale 5.",
        hint: "Imagine uma reta numérica ou separe o número em centenas, dezenas e unidades.",
      },
      {
        slug: "operacoes",
        name: "Operações",
        description: "Pratique adição, subtração, multiplicação e divisão.",
        lesson: "Somar é juntar. Subtrair pode ajudar a descobrir quanto sobra. Multiplicar é uma forma rápida de juntar grupos iguais. Dividir pode ser repartir em partes iguais.",
        example: "Se 3 amigos recebem 4 lápis cada, são 3 × 4 = 12 lápis. Repartindo os 12 entre eles, fazemos 12 ÷ 3 = 4.",
        hint: "Separe os números em partes menores ou desenhe grupos iguais para fazer a conta.",
      },
      {
        slug: "medidas",
        name: "Medidas",
        description: "Explore tempo, distâncias, massa e capacidade.",
        lesson: "Confira a unidade antes de calcular. Uma hora tem 60 minutos. Um metro tem 100 centímetros. Um quilo tem 1.000 gramas e um litro tem 1.000 mililitros.",
        example: "Uma receita usa meio litro de água. Como 1 litro tem 1.000 mililitros, meio litro tem 500 mililitros.",
        hint: "Escreva quanto vale uma unidade inteira. Use esse valor para converter a quantidade da pergunta.",
      },
    ],
  },
};

export const legacyLessons = {
  portugues: subjects.portugues.topics.map((topic): Topic => ({
    ...topic,
    questions: questions.portugues[topic.slug].map((question) => ({
      ...question,
      explanation: explanations[question.id],
    })),
  })),
  matematica: subjects.matematica.topics.map((topic): Topic => ({
    ...topic,
    questions: questions.matematica[topic.slug].map((question) => ({
      ...question,
      explanation: explanations[question.id],
    })),
  })),
};
