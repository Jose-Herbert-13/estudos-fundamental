"use client";

import { useRef, useState, type FormEvent } from "react";
import QuestionCard from "@/components/QuestionCard";
import { ReadAloud } from "@/components/ReadAloud";
import type { StudyQuestion } from "@/types/question";

export function LessonQuestion({ question, label, nextLabel, onNext }: {
  question: StudyQuestion;
  label: string;
  nextLabel: string;
  onNext: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const feedback = useRef<HTMLDivElement>(null);
  const correct = selected === question.correctAnswer;

  function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (selected === null || checked) return;
    setChecked(true);
    requestAnimationFrame(() => feedback.current?.focus());
  }

  return (
    <section className="question-panel lesson-question" aria-label={label}>
      <p className="lesson-eyebrow">{label}</p>
      <h3>{question.statement}</h3>
      <ReadAloud label="Ouvir questão" parts={[
        { text: question.statement, language: "pt-BR" },
        ...question.options.map((text, index) => ({ text: `Alternativa ${String.fromCharCode(65 + index)}. ${text}`, language: "pt-BR" })),
      ]} />
      <form onSubmit={check}>
        <QuestionCard question={question} onSelect={setSelected} selectedOption={selected} checked={checked} />
        {checked && (
          <div ref={feedback} tabIndex={-1} className={`feedback ${correct ? "feedback-correct" : "feedback-try"}`}>
            <strong>{correct ? "Você acertou!" : "Vamos conferir o raciocínio?"}</strong>
            <p>{question.explanation}</p>
          </div>
        )}
        <div className="question-actions">
          {checked
            ? <button key="next" type="button" className="button button-primary" onClick={() => onNext(correct)}>{nextLabel}</button>
            : <button key="check" type="submit" className="button button-primary" disabled={selected === null}>Conferir resposta</button>}
        </div>
      </form>
    </section>
  );
}
