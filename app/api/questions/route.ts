import { NextResponse } from "next/server";
import { questions } from "@/data/questions";
import { getTopics, isSubject } from "@/data/curriculum";
import { isGrade } from "@/data/grades";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const subject = searchParams.get("subject");
  const difficulty = searchParams.get("difficulty");
  const year = searchParams.get("year");

  if (!subject || !isSubject(subject)) {
    return NextResponse.json({ error: "Matéria inválida" }, { status: 400 });
  }

  if (!difficulty) {
    return NextResponse.json({ error: "Dificuldade obrigatória" }, { status: 400 });
  }

  if (year === null) {
    if (subject !== "portugues" && subject !== "matematica") {
      return NextResponse.json({ error: "Informe o ano para esta matéria" }, { status: 400 });
    }
    return NextResponse.json(Object.values(questions[subject]).flat().filter((q) => q.difficulty === difficulty));
  }

  if (!isGrade(year)) {
    return NextResponse.json({ error: "Ano inválido" }, { status: 400 });
  }

  const allQuestions = getTopics(year, subject)
    .flatMap((topic) => topic.questions)
    .filter((question) => question.difficulty === difficulty);

  return NextResponse.json(allQuestions);
}
