import type { Metadata } from "next";
import { Suspense } from "react";
import { RevisionPractice } from "@/components/RevisionPractice";

export const metadata: Metadata = { title: "Revisão" };

export default function ReviewPage() {
  return (
    <Suspense fallback={<main className="shell inside" id="conteudo"><p role="status">Carregando revisão…</p></main>}>
      <RevisionPractice />
    </Suspense>
  );
}
