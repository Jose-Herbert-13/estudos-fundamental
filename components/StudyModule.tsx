import Link from "next/link";
import type { Topic } from "@/types/question";
import { LuLightbulb } from "react-icons/lu";

export function StudyModule({ module, exercises }: {
  module: NonNullable<Topic["module"]>;
  exercises: { href: string; count: number }[];
}) {
  return (
    <div className="study-module">
      <nav aria-label="Conteúdo do módulo" className="module-index">
        {module.sections.map(({ title }, index) => (
          <a href={`#assunto-${index + 1}`} key={title}>{title}</a>
        ))}
        <a href="#atividade">Prática guiada</a>
      </nav>
      {module.sections.map(({ title, content }, index) => (
        <section className="module-section" id={`assunto-${index + 1}`} key={title}>
          <h2>{title}</h2>
          <p>{content}</p>
          {exercises[index]?.count > 0 && (
            <Link className="button button-outline" href={exercises[index].href}>
              Praticar {title} · {exercises[index].count} questões
            </Link>
          )}
        </section>
      ))}
      <section id="atividade" className="lesson-panel practice-activity" aria-labelledby="guided-title">
        <span className="heading-icon"><LuLightbulb aria-hidden="true" /></span>
        <div>
          <h2 id="guided-title">Prática guiada</h2>
          <p>{module.application.prompt}</p>
          <details>
            <summary>Ver uma resolução possível</summary>
            <p>{module.application.model}</p>
          </details>
        </div>
      </section>
    </div>
  );
}
