import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QualificationDetailPage from "@/components/qualifications/qualification-detail-page";
import {
  allProgrammeQualifications,
  getProgrammeQualification,
} from "@/components/programmes/programmes-data";

type Props = { params: Promise<{ area: string; qualification: string }> };

export function generateStaticParams() {
  return allProgrammeQualifications.map((item) => ({
    area: item.areaSlug,
    qualification: item.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { area, qualification } = await params;
  const item = getProgrammeQualification(area, qualification);
  if (!item) return {};
  return {
    title: `${item.detail.title} | Qualifications | Pioneer International Campus`,
    description: item.detail.overview,
  };
}

export default async function Page({ params }: Props) {
  const { area, qualification } = await params;
  const item = getProgrammeQualification(area, qualification);
  if (!item) notFound();
  return <QualificationDetailPage qualification={item} />;
}
