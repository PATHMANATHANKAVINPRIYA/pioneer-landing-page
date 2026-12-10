import type { ReactNode } from "react";
import QualificationDetailLayout from "@/components/qualifications/qualification-detail-layout";
import { getQualification } from "@/lib/qualifications-data";

type Props = {
  children: ReactNode;
  params: Promise<{ area: string; qualification: string }>;
};
export default async function QualificationDetailRouteLayout({ children, params }: Props) {
  const { area, qualification } = await params;
  const item = getQualification(area, qualification);

  if (!item) return children;

  return <QualificationDetailLayout qualification={item}>{children}</QualificationDetailLayout>;
}
