import { notFound } from "next/navigation";
import { ActivityPractice } from "@/components/Practice";
import { activities, activityPath, getLevels, getTopic, isDifficulty, isSubject, levels, progressKey, topicPath } from "@/data/curriculum";
import { gradeLabel, isGrade } from "@/data/grades";

export function generateStaticParams() {
  return activities.map(({ grade, subject, topic, difficulty }) => ({
    year: grade,
    subject,
    topic: topic.slug,
    difficulty,
  }));
}

export default async function GamePage({ params }: {
  params: Promise<{ year: string; subject: string; topic: string; difficulty: string }>;
}) {
  const { year, subject, topic: slug, difficulty } = await params;
  if (!isGrade(year) || !isSubject(subject) || !isDifficulty(difficulty)) notFound();
  const topic = getTopic(year, subject, slug);
  if (!topic) notFound();

  const pool = topic.questions
    .filter((question) => question.difficulty === difficulty)
    .map((question) => ({
      ...question,
      hint: topic.hint,
      spokenPassageLanguage: subject === "ingles" ? "en" : undefined,
    }));
  if (!pool.length) notFound();

  const lessonLevels = getLevels(topic);
  const multiple = lessonLevels.length > 1;
  const next = lessonLevels[lessonLevels.indexOf(difficulty) + 1];
  const path = activityPath(year, subject, slug, difficulty);

  const back = topic.moduleSection
    ? { href: `${topicPath(year, subject, topic.moduleSection.parent)}#assunto-${topic.moduleSection.section}`, label: "Voltar ao assunto" }
    : { href: topicPath(year, subject, slug), label: multiple ? "Escolher nível" : "Voltar à aula" };

  return (
    <main className={`shell inside practice-shell tone-${subject}`} id="conteudo">
      <ActivityPractice
        key={path}
        title={topic.name}
        subtitle={multiple ? `${gradeLabel(year)} · Nível ${levels[difficulty].name.toLowerCase()}` : gradeLabel(year)}
        back={back}
        activity={{
          path: progressKey(year, subject, topic, difficulty),
          nextPath: next ? activityPath(year, subject, slug, next) : undefined,
          reviewPath: `/revisao?ano=${year}`,
        }}
        pool={pool}
      />
    </main>
  );
}
