import { getChapterLessons } from "@/data/textbook";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowRight, LuLightbulb } from "react-icons/lu";
import { PageTitle } from "@/components/StudyUI";
import { StudyModule, type LessonExercise } from "@/components/StudyModule";
import { LevelProgress } from "@/components/ProgressViews";
import { activityPath, getLevels, getSubjects, getTopic, getTopics, isSubject, levels, progressKey, subjectPath, subjects, topicPath } from "@/data/curriculum";
import { gradeKeys, gradeLabel, isGrade } from "@/data/grades";
import { shuffleQuestion } from "@/utils/shuffleQuestion";
import { roundSize } from "@/utils/rounds";

export function generateStaticParams() {
  return gradeKeys.flatMap((year) => getSubjects(year).flatMap((subject) =>
    getTopics(year, subject).map(({ slug }) => ({ year, subject, topic: slug })),
  ));
}

type Props = { params: Promise<{ year: string; subject: string; topic: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year, subject, topic } = await params;
  if (!isGrade(year) || !isSubject(subject)) return {};
  const lesson = getTopic(year, subject, topic);
  return lesson ? { title: `${lesson.name} · ${gradeLabel(year)}` } : {};
}

export default async function TopicPage({ params }: Props) {
  const { year, subject, topic: slug } = await params;
  if (!isGrade(year) || !isSubject(subject)) notFound();
  const topic = getTopic(year, subject, slug);
  if (!topic) notFound();
  const back = { href: subjectPath(year, subject), label: `${subjects[subject].name} · ${gradeLabel(year)}` };
  if (topic.module) {
    const chapters = topic.module.sections;
    const topics = getTopics(year, subject);
    const quickLessons = topics.filter(({ module, moduleSection }) => !module && !moduleSection);
    const exercises = topics
      .filter(({ moduleSection }) => moduleSection?.parent === slug)
      .map((practice, index): LessonExercise => {
        const [checkpoint, ...review] = [...practice.questions].reverse();
        const section = practice.moduleSection?.section;
        const mathFourth = year === "4" && subject === "matematica";
        const exploration = mathFourth && section === 4
          ? slug === "operacoes-fracoes-financas" ? "fractions" : "area"
          : undefined;

        return {
          href: activityPath(year, subject, practice.slug, "facil"),
          count: practice.questions.length,
          checkpoint: shuffleQuestion(checkpoint),
          review: review.slice(0, 4),
          exploration,
          lessons: getChapterLessons(year, subject, slug, chapters[index], index, quickLessons),
        };
      });

    return (
      <main className={`shell inside tone-${subject}`} id="conteudo">
        <PageTitle back={back} title={topic.name} description={topic.description} />
        <StudyModule path={topicPath(year, subject, slug)} module={topic.module} exercises={exercises} />
      </main>
    );
  }

  const lessonLevels = getLevels(topic);
  const single = lessonLevels.length === 1;

  return (
    <main className={`shell inside tone-${subject}`} id="conteudo">
      <PageTitle back={back} title={topic.name} description={topic.description} />
      <section className="lesson-panel" aria-labelledby="lesson-title">
        <span className="heading-icon"><LuLightbulb aria-hidden="true" /></span>
        <div>
          <h2 id="lesson-title">Aprenda com um exemplo</h2>
          <p>{topic.lesson}</p>
          <p className="lesson-example">{topic.example}</p>
        </div>
      </section>
      {topic.practice && (
        <section className="lesson-panel practice-activity" aria-labelledby="practice-activity-title">
          <div>
            <h2 id="practice-activity-title">Experimente</h2>
            <p>{topic.practice}</p>
          </div>
        </section>
      )}
      <section aria-labelledby="level-title">
        <h2 className="section-title" id="level-title">{single ? "Hora de praticar" : "Escolha um nível"}</h2>
        <div className="topic-grid">
          {lessonLevels.map((level, index) => (
            <Link key={level} href={activityPath(year, subject, slug, level)} className="topic-card">
              {!single && <span className="level-bars" aria-hidden="true">
                {lessonLevels.map((bar, barIndex) => <i key={bar} className={barIndex <= index ? "filled" : ""} />)}
              </span>}
              <h3>{single ? "Rodada de exercícios" : levels[level].name}</h3>
              <p>{single ? `${Math.min(roundSize, topic.questions.length)} questões com dicas e explicações.` : levels[level].description}</p>
              <LevelProgress path={progressKey(year, subject, topic, level)} />
              <span>Começar rodada <LuArrowRight aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
