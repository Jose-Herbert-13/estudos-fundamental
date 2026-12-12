import { notFound, permanentRedirect } from "next/navigation";
import { activityPath, getTopic, isDifficulty } from "@/data/curriculum";

export default async function LegacyActivityPage({ params }: { params: Promise<{ subject: string; topic: string; difficulty: string }> }) {
  const { subject, topic: slug, difficulty } = await params;
  if ((subject !== "portugues" && subject !== "matematica") || !isDifficulty(difficulty)) notFound();
  if (!getTopic("4", subject, slug)) notFound();
  permanentRedirect(activityPath("4", subject, slug, difficulty));
}
