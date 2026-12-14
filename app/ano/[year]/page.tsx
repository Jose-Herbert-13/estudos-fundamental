import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowRight } from "react-icons/lu";
import { PageTitle, SubjectIcon } from "@/components/StudyUI";
import { getSubjects, getTopics, subjectPath, subjects, yearPath } from "@/data/curriculum";
import { gradeKeys, gradeLabel, grades, isGrade } from "@/data/grades";

export function generateStaticParams() {
  return gradeKeys.map((year) => ({ year }));
}

type Props = { params: Promise<{ year: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params;
  return isGrade(year) ? { title: gradeLabel(year), description: grades[year].description } : {};
}

export default async function YearPage({ params }: Props) {
  const { year } = await params;
  if (!isGrade(year)) notFound();

  return (
    <main className="shell inside" id="conteudo">
      <PageTitle back={{ href: "/#trilhas", label: "Todos os anos" }} title={gradeLabel(year)} description={grades[year].description} />
      <nav className="year-nav" aria-label="Trocar de ano">
        {gradeKeys.map((grade) => <Link href={yearPath(grade)} key={grade} aria-current={year === grade ? "page" : undefined}>{gradeLabel(grade)}</Link>)}
      </nav>
      <section aria-labelledby="subjects-title">
        <h2 className="section-title" id="subjects-title">Escolha uma matéria</h2>
        <div className="subject-grid year-subjects">
          {getSubjects(year).map((subject) => {
            const count = getTopics(year, subject).filter((topic) => !topic.moduleSection).length;
            return (
              <article key={subject} className={`subject-card tone-${subject}`}>
                <div className="subject-card-top">
                  <SubjectIcon subject={subject} />
                  <span className="topic-count">{count} {count === 1 ? "assunto" : "assuntos"}</span>
                </div>
                <h3>{subjects[subject].name}</h3>
                <p>{subjects[subject].description}</p>
                <Link className="subject-link" href={subjectPath(year, subject)}>
                  Explorar {subjects[subject].name} <LuArrowRight aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
      <div className="grade-actions">
        <Link className="button button-secondary" href={`/progresso?ano=${year}`}>Progresso do {gradeLabel(year)}</Link>
        <Link className="button button-outline" href={`/revisao?ano=${year}`}>Revisão do {gradeLabel(year)}</Link>
      </div>
    </main>
  );
}
