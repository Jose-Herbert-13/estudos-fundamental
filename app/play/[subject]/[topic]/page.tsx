import { notFound, permanentRedirect } from "next/navigation";
import { getTopic, topicPath } from "@/data/curriculum";

export default async function LegacyTopicPage({ params }: { params: Promise<{ subject: string; topic: string }> }) {
  const { subject, topic: slug } = await params;
  if (subject !== "portugues" && subject !== "matematica") notFound();
  if (!getTopic("4", subject, slug)) notFound();
  permanentRedirect(topicPath("4", subject, slug));
}
