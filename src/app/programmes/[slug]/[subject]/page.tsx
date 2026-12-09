import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const instant = false;
import ProgrammeSubjectPage from "@/components/programmes/programme-subject-page";
import { programmeAreas } from "@/components/programmes/programmes-data";

type Props = { params: Promise<{ slug: string; subject: string }> };

export function generateStaticParams() {
  return programmeAreas.flatMap((area) =>
    area.subjects.map((subject) => ({ slug: area.slug, subject: subject.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, subject: subjectSlug } = await params;
  const area = programmeAreas.find((a) => a.slug === slug);
  const subject = area?.subjects.find((s) => s.slug === subjectSlug);
  if (!subject) return {};
  return {
    title: `${subject.title} | ${area?.title} | Programmes`,
    description: subject.description,
  };
}

export default async function Page({ params }: Props) {
  const { slug, subject: subjectSlug } = await params;
  const area = programmeAreas.find((a) => a.slug === slug);
  const subject = area?.subjects.find((s) => s.slug === subjectSlug);
  if (!area || !subject) notFound();
  return <ProgrammeSubjectPage subject={subject} />;
}
