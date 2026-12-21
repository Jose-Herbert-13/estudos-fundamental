import type { TextbookLesson } from "@/data/textbook";
import { ReadAloud } from "@/components/ReadAloud";

export function ChapterLessons({ lessons, chapter }: { lessons: TextbookLesson[]; chapter: number }) {
  return (
    <div className="chapter-lessons">
      <nav className="module-index" aria-label="Subassuntos deste capítulo">
        {lessons.map(([title], index) => (
          <a key={title} href={`#subassunto-${chapter}-${index + 1}`}>{title}</a>
        ))}
      </nav>
      {lessons.map(([title, explanation, example, steps, exercise, solution], index) => {
        const id = `subassunto-${chapter}-${index + 1}`;
        return (
          <article className="chapter-lesson" id={id} aria-labelledby={`${id}-title`} key={title}>
            <h3 id={`${id}-title`}>{title}</h3>
            <ReadAloud parts={[{ text: explanation, language: "pt-BR" }]} label="Ouvir subaula" />
            <p>{explanation}</p>
            <div className="chapter-example">
              <h4>Exemplo passo a passo</h4>
              <p>{example}</p>
              <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
            </div>
            <div className="chapter-exercise">
              <h4>Agora é sua vez</h4>
              <p>{exercise}</p>
              <details>
                <summary>Conferir minha solução</summary>
                <p>{solution}</p>
              </details>
            </div>
          </article>
        );
      })}
    </div>
  );
}
