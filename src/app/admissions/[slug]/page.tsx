import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense, type ComponentType } from "react";
import FinancialAidPage from "@/components/admissions/financial-aid-page";
import GraduateAdmissionsPage from "@/components/admissions/graduate-admissions-page";
import InternationalStudentsPage from "@/components/admissions/international-students-page";
import TuitionCostsPage from "@/components/admissions/tuition-costs-page";
import UndergraduateAdmissionsPage from "@/components/admissions/undergraduate-admissions-page";
import VisitCampusPage from "@/components/admissions/visit-campus-page";

type AdmissionsEntry = {
  title: string;
  description: string;
  Page: ComponentType;
};

const pages: Record<string, AdmissionsEntry> = {
  "graduate-admissions": {
    title: "Graduate Admissions",
    description:
      "Take your academic journey further with advanced programmes built for your next level of achievement.",
    Page: GraduateAdmissionsPage,
  },
  "financial-aid-scholarships": {
    title: "Financial Aid & Scholarships",
    description:
      "Explore financial support and scholarship opportunities designed to make quality education more accessible.",
    Page: FinancialAidPage,
  },
  "visit-campus": {
    title: "Visit Campus",
    description:
      "Step inside Pioneer and experience the place where learning, connection, and opportunity come together.",
    Page: VisitCampusPage,
  },
  "undergraduate-admissions": {
    title: "Undergraduate Admissions",
    description:
      "Begin your higher education journey with programmes designed to build knowledge, confidence, and a strong foundation for your future.",
    Page: UndergraduateAdmissionsPage,
  },
  "international-students": {
    title: "International Students",
    description:
      "Join a diverse learning community and experience a world of new academic and cultural opportunities.",
    Page: InternationalStudentsPage,
  },
  "tuition-costs": {
    title: "Tuition & Costs",
    description:
      "Plan your education with transparent fees and flexible options built around your goals.",
    Page: TuitionCostsPage,
  },
};

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = pages[slug];
  if (!entry) return {};

  return {
    title: entry.title,
    description: entry.description,
  };
}

async function AdmissionsSubPageContent({ params }: Props) {
  const { slug } = await params;
  const entry = pages[slug];

  if (!entry) notFound();

  const { Page } = entry;
  return <Page />;
}

export default function AdmissionsSubPage({ params }: Props) {
  return (
    <Suspense>
      <AdmissionsSubPageContent params={params} />
    </Suspense>
  );
}
