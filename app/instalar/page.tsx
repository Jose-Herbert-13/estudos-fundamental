import type { Metadata } from "next";
import Image from "next/image";
import { PageTitle } from "@/components/StudyUI";

export const metadata: Metadata = {
  title: "Instalar no celular",
  description: "Coloque o Clube do Saber na tela inicial do Android ou do iPhone.",
};

export default function InstallPage() {
  return (
    <main className="shell inside practice-shell" id="conteudo">
      <PageTitle
        back={{ href: "/", label: "Início" }}
        title="Instalar no celular"
        description="Adicione o Clube do Saber à tela inicial para abrir as atividades pelo ícone."
      >
        <Image className="install-icon" src="/app-icons/icon-192.png" alt="" width={64} height={64} />
      </PageTitle>
      <div className="install-grid">
        <section className="progress-card" aria-labelledby="install-android">
          <h2 id="install-android">Android</h2>
          <ol>
            <li>Abra o Clube do Saber no Chrome.</li>
            <li>Toque no menu de três pontos e escolha <strong>Instalar</strong> ou <strong>Adicionar à tela inicial</strong>.</li>
            <li>Confirme e abra o Clube do Saber pelo novo ícone.</li>
          </ol>
        </section>
        <section className="progress-card" aria-labelledby="install-iphone">
          <h2 id="install-iphone">iPhone</h2>
          <ol>
            <li>Abra o Clube do Saber no Safari e toque em <strong>Compartilhar</strong>.</li>
            <li>Toque em <strong>Adicionar à Tela de Início</strong>.</li>
            <li>Ative <strong>Abrir como App da Web</strong> se a opção aparecer e toque em <strong>Adicionar</strong>.</li>
          </ol>
        </section>
      </div>
      <p className="storage-note">Use a versão publicada do site no celular. As aulas e as rodadas precisam de internet.</p>
    </main>
  );
}
