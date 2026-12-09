import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProgrammeSubjectPage from "@/components/programmes/programme-subject-page";
import { allProgrammeSubjects, getProgrammeSubject } from "@/components/programmes/programmes-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allProgrammeSubjects.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const subject = getProgrammeSubject(slug);
  if (!subject) return {};
  return {
    title: `${subject.title} | Programmes`,
    description: subject.description,
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const subject = getProgrammeSubject(slug);
  if (!subject) notFound();
  return <ProgrammeSubjectPage subject={subject} />;
}
