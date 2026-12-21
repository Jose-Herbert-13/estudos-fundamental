"use client";

import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { LuArrowLeft, LuArrowRight, LuLightbulb } from "react-icons/lu";
import { ChapterLessons } from "@/components/ChapterLessons";
import type { TextbookLesson } from "@/data/textbook";
import { LessonQuestion } from "@/components/LessonQuestion";
import { LessonExploration, type Exploration } from "@/components/LessonExploration";
import ProgressBar from "@/components/ProgressBar";
import { ReadAloud } from "@/components/ReadAloud";
import type { StudyQuestion, Topic } from "@/types/question";
import { recordAnswer, saveLesson, useProgress } from "@/utils/progress";
import { shuffleQuestion } from "@/utils/shuffleQuestion";

export type LessonExercise = {
  href: string;
  count: number;
  checkpoint: StudyQuestion;
  review: StudyQuestion[];
  exploration?: Exploration;
  lessons?: TextbookLesson[];
};

type Answer = { section: number; question: StudyQuestion; correct: boolean };

function hashStep() {
  const match = /^#(?:assunto-(\d+)|subassunto-(\d+)-\d+)$/.exec(window.location.hash);
  return match ? Number(match[1] ?? match[2]) - 1 : -1;
}

function subscribeHash(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

function learningBlocks(text: string) {
  return text.split(/(?<=[.!?])\s+(?=[\p{Lu}\p{N}‘“])/u);
}

export function StudyModule({ module, exercises, path }: {
  module: NonNullable<Topic["module"]>;
  exercises: LessonExercise[];
  path: string;
}) {
  const saved = useProgress().lessons?.[path];
  const anchor = useSyncExternalStore(subscribeHash, hashStep, () => -1);
  const [position, setPosition] = useState<number | null>(null);
  const [round, setRound] = useState<{ section: number; question: StudyQuestion }[]>([]);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [attempt, setAttempt] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const reviewStep = module.sections.length + 1;
  const step = Math.min(reviewStep - 1, position ?? (anchor < 0 ? (saved?.step ?? 0) : anchor));
  const reviewing = position === reviewStep;
  const current = reviewing ? round[answers.length] : undefined;
  const section = module.sections[step];
  const exercise = exercises[step];

  function focusHeading() {
    requestAnimationFrame(() => heading.current?.focus());
  }

  function go(next: number) {
    setPosition(next);
    saveLesson(path, Math.min(next, reviewStep - 1));
    focusHeading();
  }

  function startReview(retry?: Answer[]) {
    const pool = retry ?? exercises.map(({ review }, section) => ({
      section,
      question: review[attempt % review.length],
    }));
    setAnswers([]);
    setRound(pool.map(({ section, question }) => ({ section, question: shuffleQuestion(question) })));
    setAttempt((value) => value + 1);
    go(reviewStep);
  }

  function answerReview(correct: boolean) {
    if (!current) return;
    recordAnswer(current.question.id, correct);
    const updated = [...answers, { ...current, correct }];
    setAnswers(updated);
    if (updated.length === round.length) saveLesson(path, reviewStep - 1, updated.every((answer) => answer.correct));
    focusHeading();
  }

  return (
    <div className="study-module guided-lesson">
      <div className="lesson-toolbar">
        <label>
          Ir para
          <select value={reviewing ? reviewStep : step} onChange={(event) => {
            const next = Number(event.target.value);
            if (next === reviewStep) startReview();
            else go(next);
          }}>
            {module.sections.map(({ title }, index) => <option key={title} value={index}>{title}</option>)}
            <option value={reviewStep - 1}>Prática guiada</option>
            <option value={reviewStep}>Revisão final</option>
          </select>
        </label>
        {saved?.completed && <span className="lesson-completed">Revisão concluída</span>}
      </div>
      <ProgressBar current={reviewing ? reviewStep + 1 : step + 1} total={reviewStep + 1} label="Etapa da aula" />

      {reviewing ? (
        <section className="lesson-stage" aria-labelledby="lesson-stage-title">
          <p className="lesson-eyebrow">Uma questão por assunto</p>
          <h2 id="lesson-stage-title" ref={heading} tabIndex={-1}>Revisão final</h2>
          {current ? (
            <LessonQuestion
              key={`${attempt}-${current.question.id}`}
              question={current.question}
              label={`Questão ${answers.length + 1} de ${round.length} · ${module.sections[current.section].title}`}
              nextLabel={answers.length + 1 === round.length ? "Ver minha revisão" : "Próxima questão"}
              onNext={answerReview}
            />
          ) : (
            <div className="lesson-review">
              <p><strong>{answers.filter(({ correct }) => correct).length} de {answers.length} acertos</strong></p>
              <ul>
                {answers.map(({ section, correct, question }) => (
                  <li key={question.id}>
                    <strong>{module.sections[section].title}</strong>
                    <p>{correct ? "Você acertou." : question.explanation}</p>
                    {!correct && <button className="back-link" type="button" onClick={() => go(section)}>Rever este assunto</button>}
                  </li>
                ))}
              </ul>
              <button className="button button-primary" type="button" onClick={() => {
                const mistakes = answers.filter(({ correct }) => !correct);
                startReview(mistakes.length ? mistakes : undefined);
              }}>{answers.some(({ correct }) => !correct) ? "Tentar os erros de novo" : "Fazer outra revisão"}</button>
            </div>
          )}
        </section>
      ) : section ? (
        <div key={step}>
          <section className="module-section lesson-stage" id={`assunto-${step + 1}`} aria-labelledby="lesson-stage-title">
            <p className="lesson-eyebrow">Capítulo {step + 1} de {module.sections.length}</p>
            <h2 id="lesson-stage-title" ref={heading} tabIndex={-1}>{section.title}</h2>
            <ReadAloud key={section.title} label="Ouvir a aula" parts={[{ text: section.content, language: "pt-BR" }]} />
            {learningBlocks(section.content).map((block, index) => <p className="lesson-block" key={index}>{block}</p>)}
            {exercise.lessons && <ChapterLessons lessons={exercise.lessons} chapter={step + 1} />}
            {exercise.exploration && <LessonExploration kind={exercise.exploration} />}
          </section>
          <LessonQuestion
            key={exercise.checkpoint.id}
            question={exercise.checkpoint}
            label="Sua vez"
            nextLabel={step + 1 === module.sections.length ? "Ir para a prática guiada" : "Próximo capítulo"}
            onNext={(correct) => {
              recordAnswer(exercise.checkpoint.id, correct);
              go(step + 1);
            }}
          />
          <div className="lesson-actions">
            {step > 0 && <button type="button" className="button button-outline" onClick={() => go(step - 1)}><LuArrowLeft aria-hidden="true" /> Capítulo anterior</button>}
            <Link href={exercise.href} className="button button-outline">Mais exercícios · {exercise.count} questões</Link>
          </div>
        </div>
      ) : (
        <section className="module-section lesson-stage" id="atividade" aria-labelledby="lesson-stage-title">
          <p className="lesson-eyebrow"><LuLightbulb aria-hidden="true" /> Tente antes de conferir</p>
          <h2 id="lesson-stage-title" ref={heading} tabIndex={-1}>Prática guiada</h2>
          <p className="lesson-block">{module.application.prompt}</p>
          <details><summary>Ver uma resolução possível</summary><p>{module.application.model}</p></details>
          <div className="lesson-actions">
            <button type="button" className="button button-outline" onClick={() => go(step - 1)}><LuArrowLeft aria-hidden="true" /> Capítulo anterior</button>
            <button type="button" className="button button-primary" onClick={() => startReview()}>Começar revisão final <LuArrowRight aria-hidden="true" /></button>
          </div>
        </section>
      )}
    </div>
  );
}
