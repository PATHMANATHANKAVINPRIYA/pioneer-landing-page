import { Suspense, type ReactNode } from "react";
import QualificationDetailLayout from "@/components/qualifications/qualification-detail-layout";
import { getQualification } from "@/lib/qualifications-data";

type Props = {
  children: ReactNode;
  params: Promise<{ area: string; qualification: string }>;
};

async function QualificationDetailRouteLayoutContent({ children, params }: Props) {
  const { area, qualification } = await params;
  const item = getQualification(area, qualification);

  if (!item) return children;

  return <QualificationDetailLayout qualification={item}>{children}</QualificationDetailLayout>;
}

export default function QualificationDetailRouteLayout({ children, params }: Props) {
  return (
    <Suspense>
      <QualificationDetailRouteLayoutContent params={params}>{children}</QualificationDetailRouteLayoutContent>
    </Suspense>
  );
}
