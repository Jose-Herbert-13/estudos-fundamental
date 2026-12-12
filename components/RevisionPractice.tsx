"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { LuArrowRight, LuNotebookPen } from "react-icons/lu";
import { Practice } from "@/components/Practice";
import { GradeSelect } from "@/components/GradeSelect";
import { PageTitle } from "@/components/StudyUI";
import { questionIndex } from "@/data/curriculum";
import { gradeLabel, isGrade, type Grade } from "@/data/grades";
import type { PracticeQuestion } from "@/types/question";
import { useProgress } from "@/utils/progress";
import { drawQuestions } from "@/utils/rounds";

export function RevisionPractice() {
  const year = useSearchParams().getAll("ano");
  const grade = year.length === 1 && isGrade(year[0]) ? year[0] : "todos";
  return <ReviewSession key={grade} initialGrade={grade} />;
}

function ReviewSession({ initialGrade }: { initialGrade: Grade | "todos" }) {
  const { mistakes } = useProgress();
  const [grade, setGrade] = useState(initialGrade);
  const [round, setRound] = useState<PracticeQuestion[]>([]);
  const pool = mistakes.flatMap((id) => {
    const item = questionIndex[id];
    if (!item || (grade !== "todos" && item.grade !== grade)) return [];
    return [{
      ...item.question,
      hint: item.hint,
      spokenPassageLanguage: item.subject === "ingles" ? "en" : undefined,
    }];
  });

  if (round.length) {
    return (
      <main className="shell inside practice-shell" id="conteudo">
        <Practice
          title="Revisão"
          subtitle={grade === "todos" ? "Questões de todos os anos" : gradeLabel(grade)}
          back={{ href: "/revisao", label: "Voltar à revisão" }}
          onBack={() => setRound([])}
          pool={round}
          initial={round}
        />
      </main>
    );
  }

  return (
    <main className="shell inside" id="conteudo">
      <PageTitle back={{ href: "/", label: "Início" }} title="Revisão" description="Tente de novo as questões que você errou durante a prática." />
      <GradeSelect all value={grade} onChange={setGrade} />
      <section className="lesson-panel review-panel">
        <span className="heading-icon"><LuNotebookPen aria-hidden="true" /></span>
        <div>
          <h2>{pool.length ? `${pool.length} ${pool.length === 1 ? "questão para revisar" : "questões para revisar"}` : "Tudo em dia!"}</h2>
          <p>{pool.length
            ? "Quando você acertar uma questão, ela sai da lista de revisão."
            : "As questões que você errar nas trilhas deste ano aparecem aqui para tentar de novo."}</p>
          {pool.length
            ? <button type="button" className="button button-primary" onClick={() => setRound(drawQuestions(pool))}>Começar revisão <LuArrowRight aria-hidden="true" /></button>
            : <Link className="button button-primary" href={grade === "todos" ? "/#trilhas" : `/ano/${grade}`}>Escolher uma trilha <LuArrowRight aria-hidden="true" /></Link>}
        </div>
      </section>
    </main>
  );
}
