import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense, type ComponentType } from "react";
import AthleticsPage from "@/components/campus-life/athletics-page";
import DiningServicesPage from "@/components/campus-life/dining-services-page";
import HealthWellnessPage from "@/components/campus-life/health-wellness-page";
import HousingPage from "@/components/campus-life/housing-page";
import StudentOrganizationsPage from "@/components/campus-life/student-organizations-page";

type CampusLifeEntry = {
  title: string;
  description: string;
  Page: ComponentType;
};

const pages: Record<string, CampusLifeEntry> = {
  "dining-services": {
    title: "Dining Services",
    description:
      "Enjoy convenient dining options and welcoming spaces designed to keep campus life fresh and connected at Pioneer International Campus.",
    Page: DiningServicesPage,
  },
  athletics: {
    title: "Athletics",
    description:
      "Build teamwork, confidence, and campus spirit through sport and active student life at Pioneer International Campus.",
    Page: AthleticsPage,
  },
  "housing-residence": {
    title: "Housing & Residence",
    description:
      "Feel at home with comfortable living spaces that make campus life more connected, convenient, and memorable at Pioneer International Campus.",
    Page: HousingPage,
  },
  "student-organizations": {
    title: "Student Organizations",
    description:
      "Find your community, discover new interests, and create lasting connections beyond the classroom at Pioneer International Campus.",
    Page: StudentOrganizationsPage,
  },
  "health-wellness": {
    title: "Health & Wellness",
    description:
      "Supporting your well-being with accessible services that help you stay healthy, balanced, and ready to thrive at Pioneer International Campus.",
    Page: HealthWellnessPage,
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

async function CampusLifeSubPageContent({ params }: Props) {
  const { slug } = await params;
  const entry = pages[slug];

  if (!entry) notFound();

  const { Page } = entry;
  return <Page />;
}

export default function CampusLifeSubPage({ params }: Props) {
  return (
    <Suspense>
      <CampusLifeSubPageContent params={params} />
    </Suspense>
  );
}
