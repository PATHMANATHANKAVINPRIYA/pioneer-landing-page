import type { ReactNode } from "react";
import QualificationDetailLayout from "@/components/qualifications/qualification-detail-layout";
import { getQualification } from "@/lib/qualifications-data";

type Props = {
  children: ReactNode;
  params: Promise<{ area: string; qualification: string }>;
};

/**
 * Reusable layout for every qualification detail page — i.e. the page
 * shown after clicking "View Details" on a qualification course card
 * (`/qualifications/{area}/{qualification}`).
 *
 * The matching `page.tsx` supplies only the per-qualification body
 * content; the breadcrumb hero, hero image, qualification-details
 * sidebar, and apply actions all come from `QualificationDetailLayout`,
 * driven by the qualification record for the current route params.
 * Unknown slugs render the bare children so `page.tsx` can `notFound()`.
 */
export default async function QualificationDetailRouteLayout({ children, params }: Props) {
  const { area, qualification } = await params;
  const item = getQualification(area, qualification);

  if (!item) return children;

  return <QualificationDetailLayout qualification={item}>{children}</QualificationDetailLayout>;
}
