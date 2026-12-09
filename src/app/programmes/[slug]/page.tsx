import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProgrammeAreaPage from "@/components/programmes/programme-area-page";
import { programmeAreas } from "@/components/programmes/programmes-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return programmeAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = programmeAreas.find((a) => a.slug === slug);
  if (!area) return {};
  return {
    title: `${area.title} Qualification | Programmes`,
    description: area.description,
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const area = programmeAreas.find((a) => a.slug === slug);
  if (!area) notFound();
  const { Icon: _Icon, ...serializableArea } = area;
  return <ProgrammeAreaPage area={serializableArea} />;
}
