import Link from "next/link";
import type { ReactNode } from "react";
import { LuArrowLeft, LuBookOpen, LuCalculator, LuDumbbell, LuEarth, LuFlaskConical, LuHourglass, LuLanguages, LuPalette } from "react-icons/lu";
import type { Subject } from "@/data/lesson-builder";

const subjectIcons = {
  portugues: LuBookOpen,
  matematica: LuCalculator,
  ciencias: LuFlaskConical,
  geografia: LuEarth,
  historia: LuHourglass,
  ingles: LuLanguages,
  arte: LuPalette,
  educacao_fisica: LuDumbbell,
};

export function SubjectIcon({ subject }: { subject: Subject }) {
  const Icon = subjectIcons[subject];
  return <span className={`subject-icon tone-${subject}`}><Icon aria-hidden="true" /></span>;
}

export function PageTitle({ back, title, description, children }: {
  back?: { href: string; label: string };
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-title">
      {back && <Link href={back.href} className="back-link"><LuArrowLeft aria-hidden="true" /> {back.label}</Link>}
      {children}
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}
