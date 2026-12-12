import type { Metadata } from "next";
import { Suspense } from "react";
import { PageTitle } from "@/components/StudyUI";
import { ProgressDetails, type ProgressCatalog } from "@/components/ProgressViews";
import { activityPath, getLevels, getSubjects, getTopics, levels, progressKey, questionIndex, subjects, topicPath } from "@/data/curriculum";
import { gradeKeys } from "@/data/grades";

export const metadata: Metadata = { title: "Meu progresso" };

const catalog = Object.fromEntries(gradeKeys.map((grade) => [
  grade,
  getSubjects(grade).map((subject) => ({
    subject,
    name: subjects[subject].name,
    topics: getTopics(grade, subject).filter((topic) => topic.questions.length > 0).map((topic) => {
      const available = getLevels(topic);
      return {
        name: topic.name,
        path: topicPath(grade, subject, topic.slug),
        levels: available.map((level) => ({
          path: activityPath(grade, subject, topic.slug, level),
          name: available.length > 1 ? levels[level].name : "Rodada",
          key: progressKey(grade, subject, topic, level),
        })),
      };
    }),
  })).filter(({ topics }) => topics.length),
])) as ProgressCatalog;

const questionGrades = Object.fromEntries(
  Object.entries(questionIndex).map(([id, entry]) => [id, entry.grade]),
);

export default function ProgressPage() {
  return (
    <main className="shell inside" id="conteudo">
      <PageTitle back={{ href: "/", label: "Início" }} title="Meu progresso" description="Escolha um ano para ver o que você já praticou." />
      <Suspense fallback={<p role="status">Carregando progresso…</p>}>
        <ProgressDetails catalog={catalog} questionGrades={questionGrades} />
      </Suspense>
    </main>
  );
}
