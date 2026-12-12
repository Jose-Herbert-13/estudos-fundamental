import type { Metadata, Viewport } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Clube do Saber | Estude brincando", template: "%s | Clube do Saber" },
  description: "Trilhas do 1º ao 9º ano do Ensino Fundamental, com exemplos, exercícios comentados e revisão no seu ritmo.",
  appleWebApp: { title: "Clube do Saber", capable: true, statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#f8f6fd",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
        <SiteNav />
        {children}
        <footer className="site-footer">
          <div className="shell">
            <span>Clube do Saber · Ensino Fundamental</span>
            {process.env.CLUBE_ANDROID_BUILD !== "1" && (
              <Link className="footer-install" href="/instalar">Instalar no celular</Link>
            )}
            <span>Feito por José Herbert Andrade Silva</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
