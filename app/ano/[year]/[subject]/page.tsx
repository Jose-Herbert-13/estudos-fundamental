import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowRight, LuListChecks } from "react-icons/lu";
import { PageTitle, SubjectIcon } from "@/components/StudyUI";
import type { Topic } from "@/types/question";
import { getSubjects, getTopics, isSubject, subjectPath, subjects, topicPath, yearPath } from "@/data/curriculum";
import { gradeKeys, gradeLabel, isGrade } from "@/data/grades";

export function generateStaticParams() {
  return gradeKeys.flatMap((year) => getSubjects(year).map((subject) => ({ year, subject })));
}

type Props = { params: Promise<{ year: string; subject: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year, subject } = await params;
  return isGrade(year) && isSubject(subject) ? { title: `${subjects[subject].name} · ${gradeLabel(year)}` } : {};
}

export default async function SubjectPage({ params }: Props) {
  const { year, subject } = await params;
  if (!isGrade(year) || !isSubject(subject)) notFound();
  const topics = getTopics(year, subject);
  if (!topics.length) notFound();
  const track = subjects[subject];
  const modules = topics.filter((topic) => topic.module);
  const exercises = topics.filter((topic) => !topic.module && !topic.moduleSection);

  return (
    <main className={`shell inside tone-${subject}`} id="conteudo">
      <PageTitle back={{ href: yearPath(year), label: gradeLabel(year) }} title={track.name} description={track.description}>
        <SubjectIcon subject={subject} />
      </PageTitle>
      <div className="subject-options">
        <a className="button button-primary" href="#modulos">Ver módulos de aula</a>
        <Link className="button button-outline" href={`${subjectPath(year, subject)}/curriculo`}>
          <LuListChecks aria-hidden="true" /> Assuntos da BNCC
        </Link>
      </div>
      <section id="modulos" aria-labelledby="module-title">
        <h2 className="section-title" id="module-title">Módulos de aula</h2>
        <div className="topic-grid">
          {modules.map((topic) => (
            <Link key={topic.slug} href={topicPath(year, subject, topic.slug)} className="topic-card">
              <h3>{topic.name}</h3>
              <p>{topic.description}</p>
              <span>Abrir módulo <LuArrowRight aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>
      {exercises.length > 0 && (
        <section className="subject-rounds" aria-labelledby="topic-title">
          <h2 className="section-title" id="topic-title">Aulas rápidas e exercícios</h2>
          <ExerciseGroups topics={exercises} base={subjectPath(year, subject)} />
        </section>
      )}
    </main>
  );
}


function ExerciseGroups({ topics, base }: { topics: Topic[]; base: string }) {
  const groups = new Map<string, Topic[]>();
  for (const topic of topics) {
    const name = topic.unit ?? "Fundamentos";
    const group = groups.get(name) ?? [];
    group.push(topic);
    groups.set(name, group);
  }
  return [...groups].map(([name, group]) => (
    <div className="subject-unit" key={name}>
      {groups.size > 1 && <h3 className="unit-title">{name}</h3>}
      <div className="topic-grid">
        {group.map((topic) => (
          <Link key={topic.slug} href={`${base}/${topic.slug}`} className="topic-card">
            {groups.size > 1 ? <h4>{topic.name}</h4> : <h3>{topic.name}</h3>}
            <p>{topic.description}</p>
            <span>Ver aula e exercícios <LuArrowRight aria-hidden="true" /></span>
          </Link>
        ))}
      </div>
    </div>
  ));
}
