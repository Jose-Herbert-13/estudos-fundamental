"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LuBookOpen, LuChartNoAxesColumnIncreasing, LuHouse, LuNotebookPen } from "react-icons/lu";

const links = [
  { href: "/", label: "Início", icon: LuHouse },
  { href: "/progresso", label: "Meu progresso", icon: LuChartNoAxesColumnIncreasing },
  { href: "/revisao", label: "Revisão", icon: LuNotebookPen },
];

export default function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/">
          <span className="brand-icon"><LuBookOpen aria-hidden="true" /></span>
          <span>Clube do <strong>Saber</strong></span>
        </Link>
        <nav className="site-nav" aria-label="Navegação principal">
          {links.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
              <Icon aria-hidden="true" /> {label}
            </Link>
          ))}
        </nav>
        <Image className="portfolio-mark" src="/herbert-marca.svg" width={36} height={36} alt="Marca de José Herbert" />
      </div>
    </header>
  );
}
