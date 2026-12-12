"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { LuArrowRight, LuCircleCheck, LuNotebookPen, LuTarget, LuTrophy } from "react-icons/lu";
import ProgressBar from "@/components/ProgressBar";
import { GradeSelect } from "@/components/GradeSelect";
import { SubjectIcon } from "@/components/StudyUI";
import { gradeKeys, gradeLabel, isGrade, type Grade } from "@/data/grades";
import type { Subject } from "@/data/lesson-builder";
import { useProgress } from "@/utils/progress";

export type ProgressCatalog = Record<Grade, {
  subject: Subject;
  name: string;
  topics: {
    name: string;
    path: string;
    levels: { path: string; name: string; key: string }[];
  }[];
}[]>;

export function HomeProgress({ activityKeys, questionIds }: { activityKeys: string[]; questionIds: number[] }) {
  const { activities: completed, mistakes } = useProgress();
  const count = activityKeys.filter((key) => completed[key]).length;
  const activeQuestions = new Set(questionIds);
  const hasPendingReview = mistakes.some((id) => activeQuestions.has(id));

  return (
    <section className="home-progress" aria-labelledby="home-progress-title">
      <span className="heading-icon"><LuTrophy aria-hidden="true" /></span>
      <div className="home-progress-copy">
        <h2 id="home-progress-title">Seu progresso</h2>
        <p>{count === 0
          ? "Complete uma rodada para registrar seu primeiro resultado."
          : `${count} ${count === 1 ? "atividade praticada" : "atividades praticadas"}.`}</p>
      </div>
      {hasPendingReview && <Link href="/revisao" className="button button-outline">Revisar questões <LuArrowRight aria-hidden="true" /></Link>}
      <Link href="/progresso" className="button button-secondary">Ver progresso <LuArrowRight aria-hidden="true" /></Link>
    </section>
  );
}

export function LevelProgress({ path }: { path: string }) {
  const result = useProgress().activities[path];
  return result ? <small className="level-progress">Melhor rodada: {result.best}%</small> : null;
}

type ProgressDetailsProps = {
  catalog: ProgressCatalog;
  questionGrades: Record<number, Grade>;
};

export function ProgressDetails(props: ProgressDetailsProps) {
  const year = useSearchParams().getAll("ano");
  const grade = year.length === 1 && isGrade(year[0]) ? year[0] : undefined;
  return <GradeProgress key={grade ?? "inicio"} initialGrade={grade} {...props} />;
}

function GradeProgress({ catalog, questionGrades, initialGrade }: ProgressDetailsProps & {
  initialGrade?: Grade;
}) {
  const { activities: completed, mistakes } = useProgress();
  const [selected, setSelected] = useState(initialGrade);
  const grade = selected ?? gradeKeys.find((year) =>
    catalog[year].some(({ topics }) => topics.some(({ levels }) => levels.some(({ key }) => completed[key]))),
  ) ?? gradeKeys[0];
  const tracks = catalog[grade];
  const available = tracks.flatMap(({ topics }) => topics.flatMap(({ levels }) => levels));
  const practiced = available.filter(({ key }) => completed[key]);
  const rounds = practiced.reduce((sum, { key }) => sum + completed[key].rounds, 0);
  const pending = mistakes.filter((id) => questionGrades[id] === grade).length;
  const stats = [
    { icon: LuCircleCheck, label: "Atividades praticadas", value: `${practiced.length}/${available.length}` },
    { icon: LuTarget, label: "Rodadas concluídas", value: rounds },
    { icon: LuNotebookPen, label: "Questões para revisar", value: pending },
  ];

  return (
    <>
      <GradeSelect value={grade} onChange={setSelected} />
      <section aria-label={`Resumo do progresso do ${gradeLabel(grade)}`} className="stat-grid">
        {stats.map(({ icon: Icon, label, value }) => (
          <article className="stat-card" key={label}>
            <span className="heading-icon"><Icon aria-hidden="true" /></span>
            <strong>{value}</strong>
            <p>{label}</p>
          </article>
        ))}
      </section>
      {pending > 0 && (
        <Link className="button button-primary progress-review" href={`/revisao?ano=${grade}`}>Revisar questões <LuArrowRight aria-hidden="true" /></Link>
      )}
      <div className="progress-subjects">
        {tracks.map(({ subject, name, topics }) => {
          const entries = topics.flatMap(({ levels }) => levels);
          const count = entries.filter(({ key }) => Boolean(completed[key])).length;

          return (
            <section className={`progress-card tone-${subject}`} key={subject} aria-labelledby={`progress-${subject}`}>
              <div className="progress-card-header">
                <SubjectIcon subject={subject} />
                <div>
                  <h2 id={`progress-${subject}`}>{name}</h2>
                  <p>{count} de {entries.length} {entries.length === 1 ? "atividade praticada" : "atividades praticadas"}</p>
                </div>
              </div>
              <ProgressBar current={count} total={entries.length} label={`Atividades praticadas em ${name}`} />
              {topics.map((topic) => (
                <div className="progress-topic" key={topic.path}>
                  <h3><Link href={topic.path}>{topic.name}</Link></h3>
                  <div className="progress-levels">
                    {topic.levels.map(({ path, name, key }) => (
                      <Link href={path} key={key}>
                        {name}
                        <span>{completed[key] ? `${completed[key].best}%` : "Praticar"}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          );
        })}
      </div>
      <p className="storage-note">Seu progresso fica salvo neste dispositivo.</p>
    </>
  );
}
