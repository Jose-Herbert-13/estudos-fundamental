"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { LuArrowLeft, LuArrowRight, LuBookOpen, LuCheck, LuLightbulb, LuNotebookPen, LuRotateCcw, LuTrophy } from "react-icons/lu";
import { drawQuestions, roundSize, splitStatement } from "@/utils/rounds";
import QuestionCard from "@/components/QuestionCard";
import ProgressBar from "@/components/ProgressBar";
import { ReadAloud } from "@/components/ReadAloud";
import type { PracticeQuestion } from "@/types/question";
import { recordAnswer, recordRound } from "@/utils/progress";
type PracticeProps = {
  title: string;
  subtitle: string;
  back: { href: string; label: string };
  pool: PracticeQuestion[];
  initial?: PracticeQuestion[];
  activity?: { path: string; nextPath?: string; reviewPath: string };
  onBack?: () => void;
};

const subscribeToHydration = () => () => {};

export function ActivityPractice(props: PracticeProps) {
  const ready = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  return ready ? <Practice {...props} /> : <p role="status">Preparando a rodada…</p>;
}

export function Practice({ title, subtitle, back, pool, initial, activity, onBack }: PracticeProps) {
  const [round, setRound] = useState(() => initial ?? drawQuestions(pool));
  const seen = useRef(new Set(round.map(({ id }) => id)));
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const feedback = useRef<HTMLHeadingElement>(null);
  const question = round[index];
  const answerCorrect = selected === question?.correctAnswer;

  useEffect(() => {
    if (index > 0 || attempt > 0 || !activity) heading.current?.focus();
  }, [index, attempt, activity]);

  useEffect(() => {
    if (checked) feedback.current?.focus();
  }, [checked]);

  function checkAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!question || selected === null || checked) return;
    setChecked(true);
    if (answerCorrect) setScore((value) => value + 1);
    recordAnswer(question.id, answerCorrect);
  }

  function nextQuestion() {
    if (index + 1 === round.length && activity) recordRound(activity.path, score, round.length);
    setIndex((value) => value + 1);
    setSelected(null);
    setChecked(false);
    setShowHint(false);
  }

  function restart() {
    const unused = pool.filter(({ id }) => !seen.current.has(id));
    const next = drawQuestions(unused);
    if (unused.length < Math.min(roundSize, pool.length)) {
      seen.current.clear();
      const alreadyInRound = new Set(next.map(({ id }) => id));
      const refill = drawQuestions(pool.filter(({ id }) => !alreadyInRound.has(id)));
      next.push(...refill.slice(0, roundSize - next.length));
    }
    next.forEach(({ id }) => seen.current.add(id));
    setRound(next);
    setIndex(0);
    setScore(0);
    setSelected(null);
    setChecked(false);
    setShowHint(false);
    setAttempt((value) => value + 1);
  }

  const backControl = onBack
    ? <button type="button" className="back-link practice-back" onClick={onBack}><LuArrowLeft aria-hidden="true" /> {back.label}</button>
    : <Link className="back-link practice-back" href={back.href}><LuArrowLeft aria-hidden="true" /> {back.label}</Link>;

  if (!question) {
    return (
      <>
        {backControl}
        <section className="result-card">
          <span className="result-icon"><LuTrophy aria-hidden="true" /></span>
          <h1 ref={heading} tabIndex={-1}>Rodada concluída!</h1>
          <p>Você acertou <strong>{score} de {round.length}</strong> questões.</p>
          <p>{score === round.length ? "Muito bem! Que tal seguir praticando?" : "Você pode praticar de novo ou voltar às questões que errou."}</p>
          <div className="result-actions">
            {activity?.nextPath && score / round.length >= 0.7 && (
              <Link className="button button-primary" href={activity.nextPath}>Próximo nível <LuArrowRight aria-hidden="true" /></Link>
            )}
            {activity && score < round.length && (
              <Link href={activity.reviewPath} className="button button-primary">Revisar meus erros <LuNotebookPen aria-hidden="true" /></Link>
            )}
            {activity && <button type="button" className="button button-secondary" onClick={restart}>Nova rodada <LuRotateCcw aria-hidden="true" /></button>}
            {onBack
              ? <button type="button" className="button button-outline" onClick={onBack}>{back.label}</button>
              : <Link href={back.href} className="button button-outline">{back.label}</Link>}
          </div>
        </section>
      </>
    );
  }

  const { passage, prompt } = splitStatement(question.statement);
  const speech = [
    ...(passage ? [{ text: passage.replaceAll("●", "bolinha,"), language: question.spokenPassageLanguage ?? "pt-BR" }] : []),
    { text: prompt, language: "pt-BR" },
    ...question.options.map((option, i) => ({
      text: `Alternativa ${String.fromCharCode(65 + i)}: ${option}`,
      language: "pt-BR",
    })),
  ];

  return (
    <>
      {backControl}
      <header className="practice-heading">
        <div><h1>{title}</h1><p>{subtitle}</p></div>
        <span className="question-count">Questão {index + 1} de {round.length}</span>
      </header>
      <ProgressBar current={index + Number(checked)} total={round.length} label="Questões respondidas nesta rodada" />
      <section className="question-panel" aria-labelledby="question-title">
        {passage && <blockquote className="reading"><LuBookOpen aria-hidden="true" /> <p>{passage}</p></blockquote>}
        <h2 ref={heading} id="question-title" tabIndex={-1}>{prompt}</h2>
        <ReadAloud
          key={`${attempt}-${question.id}-${checked}`}
          parts={checked ? [{ text: question.explanation, language: "pt-BR" }] : speech}
          label={checked ? "Ouvir explicação" : "Ouvir questão"}
        />
        <form onSubmit={checkAnswer}>
          <QuestionCard question={question} selectedOption={selected} onSelect={setSelected} checked={checked} />
          {showHint && !checked && <p className="hint" id="question-hint">{question.hint}</p>}
          {checked && (
            <div className={`feedback ${answerCorrect ? "feedback-correct" : "feedback-try"}`}>
              <h3 ref={feedback} tabIndex={-1}>{answerCorrect ? "Você acertou!" : "Vamos entender a resposta?"}</h3>
              <p>{question.explanation}</p>
            </div>
          )}
          <div className="question-actions">
            {checked ? (
              <button key="next" type="button" className="button button-primary" onClick={nextQuestion}>
                {index + 1 === round.length ? "Ver resultado" : "Próxima questão"} <LuArrowRight aria-hidden="true" />
              </button>
            ) : (
              <>
                <button type="button" className="button button-outline hint-button" aria-expanded={showHint} onClick={() => setShowHint((value) => !value)}>
                  <LuLightbulb aria-hidden="true" /> {showHint ? "Ocultar dica" : "Quero uma dica"}
                </button>
                <button key="check" type="submit" className="button button-primary" disabled={selected === null}>
                  Conferir <LuCheck aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </form>
      </section>
    </>
  );
}
