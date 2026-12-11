import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import QualificationAreaPage from "@/components/qualifications/qualification-area-page";
import { getQualificationArea, qualificationAreas } from "@/lib/qualifications-data";

type Props = { params: Promise<{ area: string }> };

export function generateStaticParams() {
  return qualificationAreas.map((area) => ({ area: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { area } = await params;
  const item = getQualificationArea(area);
  if (!item) return {};

  return {
    title: `${item.title} | Qualifications | Pioneer International Campus`,
    description: item.description,
  };
}

async function QualificationAreaContent({ params }: Props) {
  const { area } = await params;
  const item = getQualificationArea(area);
  if (!item) notFound();

  return <QualificationAreaPage areaSlug={item.slug} />;
}

export default function Page({ params }: Props) {
  return (
    <Suspense>
      <QualificationAreaContent params={params} />
    </Suspense>
  );
}
