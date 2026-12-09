import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QualificationDetailPage from "@/components/qualifications/qualification-detail-page";
import {
  allQualifications,
  getQualification,
} from "@/lib/qualifications-data";

type Props = { params: Promise<{ area: string; qualification: string }> };

export function generateStaticParams() {
  return allQualifications.map((item) => ({
    area: item.areaSlug,
    qualification: item.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { area, qualification } = await params;
  const item = getQualification(area, qualification);
  if (!item) return {};
  return {
    title: `${item.detail.title} | Qualifications | Pioneer International Campus`,
    description: item.detail.overview,
  };
}

export default async function Page({ params }: Props) {
  const { area, qualification } = await params;
  const item = getQualification(area, qualification);
  if (!item) notFound();
  return <QualificationDetailPage qualification={item} />;
}
