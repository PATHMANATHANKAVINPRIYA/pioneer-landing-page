import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import OrganizationDetailPage from "@/components/campus-life/organization-detail-page";
import { getStudentOrganization, studentOrganizations } from "@/lib/student-organizations";

type Props = {
  params: Promise<{ org: string }>;
};

export function generateStaticParams() {
  return studentOrganizations.map((org) => ({ org: org.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { org } = await params;
  const organization = getStudentOrganization(org);
  if (!organization) return {};

  return {
    title: `${organization.name} | Student Organizations`,
    description: organization.shortDescription,
  };
}

async function OrganizationContent({ params }: Props) {
  const { org } = await params;
  const organization = getStudentOrganization(org);

  if (!organization) notFound();

  return <OrganizationDetailPage organization={organization} />;
}

export default function StudentOrganizationDetailRoute({ params }: Props) {
  return (
    <Suspense>
      <OrganizationContent params={params} />
    </Suspense>
  );
}
