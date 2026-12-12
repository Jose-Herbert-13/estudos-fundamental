import { notFound, permanentRedirect } from "next/navigation";
import { subjectPath } from "@/data/curriculum";

export default async function LegacySubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = await params;
  if (subject !== "portugues" && subject !== "matematica") notFound();
  permanentRedirect(subjectPath("4", subject));
}
