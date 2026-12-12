import Link from "next/link";
import { PageTitle } from "@/components/StudyUI";

export default function NotFound() {
  return (
    <main className="shell inside" id="conteudo">
      <PageTitle title="Página não encontrada" description="Volte ao início para escolher seu ano e encontrar as atividades." />
      <Link className="button button-primary" href="/">Ir para o início</Link>
    </main>
  );
}
