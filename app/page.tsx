import Link from "next/link";
import { LuArrowDown, LuArrowRight, LuBookOpen, LuGraduationCap } from "react-icons/lu";
import { HomeProgress } from "@/components/ProgressViews";
import { gradeLabel, grades, stages } from "@/data/grades";
import { activities, questionIndex, yearPath } from "@/data/curriculum";

export default function Home() {
  return (
    <main id="conteudo" className="shell home">
      <section className="hero grade-hero" aria-labelledby="welcome-title">
        <div className="hero-copy">
          <span className="grade"><LuGraduationCap aria-hidden="true" /> Do 1º ao 9º ano</span>
          <h1 id="welcome-title">O que você quer <em>aprender hoje?</em></h1>
          <p>Escolha seu ano, aprenda com exemplos e pratique no seu ritmo.</p>
          <a className="button button-yellow" href="#anos-iniciais">Escolher meu ano <LuArrowDown aria-hidden="true" /></a>
        </div>
        <nav className="hero-stages" aria-label="Etapas do Ensino Fundamental">
          {stages.map((stage) => (
            <a key={stage.key} href={`#${stage.key}`}>
              <span className="stage-icon">{stage.key === "anos-iniciais" ? <LuBookOpen aria-hidden="true" /> : <LuGraduationCap aria-hidden="true" />}</span>
              <span><strong>{stage.name}</strong><small>{stage.range}</small></span>
              <LuArrowRight className="stage-arrow" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </section>

      <div id="trilhas" className="grade-picker">
        {stages.map((stage) => (
          <section className={`grade-stage ${stage.key}`} key={stage.key} id={stage.key} aria-labelledby={`${stage.key}-title`}>
            <header className="section-heading">
              <span className="heading-icon">{stage.key === "anos-iniciais" ? <LuBookOpen aria-hidden="true" /> : <LuGraduationCap aria-hidden="true" />}</span>
              <div><h2 id={`${stage.key}-title`}>{stage.name}</h2><p>{stage.range} do Ensino Fundamental</p></div>
            </header>
            <div className="grade-grid" style={{ "--grade-columns": stage.grades.length } as React.CSSProperties}>
              {stage.grades.map((grade) => (
                <Link className="grade-card" key={grade} href={yearPath(grade)}>
                  <span className="grade-card-number">{gradeLabel(grade)}</span>
                  <span className="grade-card-description">{grades[grade].highlights}</span>
                  <LuArrowRight className="grade-card-arrow" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
      <HomeProgress activityKeys={activities.map(({ key }) => key)} questionIds={Object.keys(questionIndex).map(Number)} />
    </main>
  );
}
