import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTitle } from "@/components/StudyUI";
import { getCurriculumReference, officialBncc } from "@/data/bncc-reference";
import { getSubjects, getTopics, isSubject, subjectPath, subjects, topicPath } from "@/data/curriculum";
import { gradeKeys, gradeLabel, isGrade } from "@/data/grades";

export function generateStaticParams() {
  return gradeKeys.flatMap((year) => getSubjects(year).map((subject) => ({ year, subject })));
}

export const metadata: Metadata = { title: "Referência curricular" };

export default async function CurriculumReferencePage({ params }: { params: Promise<{ year: string; subject: string }> }) {
  const { year, subject } = await params;
  if (!isGrade(year) || !isSubject(subject)) notFound();
  const groups = getCurriculumReference(year, subject);
  if (!groups.length) notFound();
  const modules = getTopics(year, subject).filter((topic) => topic.module);

  return (
    <main className={`shell inside tone-${subject}`} id="conteudo">
      <PageTitle
        back={{ href: subjectPath(year, subject), label: "Voltar às aulas" }}
        title={`${subjects[subject].name} no ${gradeLabel(year)}`}
        description="Consulte os assuntos da BNCC e os objetivos de aprendizagem associados a cada um."
      />
      <nav className="module-index" aria-label="Módulos de estudo desta matéria">
        {modules.map((topic) => <Link key={topic.slug} href={topicPath(year, subject, topic.slug)}>{topic.name}</Link>)}
      </nav>
      <div className="curriculum-reference">
        {groups.map((group) => (
          <details className="module-section" key={group.id}>
            <summary>{group.name}</summary>
            {group.objects.map((object) => (
              <section className="curriculum-object" key={object.id}>
                <h2>{object.name}</h2>
                <ul>
                  {object.goals.map(({ code, goal, page }) => (
                    <li key={code}>
                      <a href={`${officialBncc}#page=${page}`}>{code}</a>
                      <p>{goal}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </details>
        ))}
      </div>
      <p className="storage-note">
        Referência oficial do MEC. Índice adaptado dos <a className="back-inline" href="https://github.com/bncc-dev/bncc-dados">dados abertos da BNCC</a>, compilados pela Profy sob <a className="back-inline" href="https://creativecommons.org/licenses/by/4.0/deed.pt-br">CC BY 4.0</a>.
      </p>
    </main>
  );
}
