import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense, type ComponentType } from "react";
import AboutPage from "@/components/about/about-page";
import AccreditationsPage from "@/components/about/accreditations-page";
import HistoryPage from "@/components/about/history-page";
import MissionValuesPage from "@/components/about/mission-values-page";
import ResearchPage from "@/components/about/research-page";
import VisionPage from "@/components/about/vision-page";
import VirtualCampusTourPage from "@/components/about/virtual-campus-tour-page";

type AboutEntry = {
  title: string;
  description: string;
  Page: ComponentType;
};

const pages: Record<string, AboutEntry> = {
  "about-pioneer-international": {
    title: "About Us",
    description:
      "Learn about Pioneer International Campus in Kandy, Sri Lanka: our mission, values, leadership, campus, and academic partnerships delivering internationally recognised qualifications.",
    Page: AboutPage,
  },
  "mission-and-values": {
    title: "Mission & Values",
    description:
      "The mission, vision, and core values that guide Pioneer International Campus in Kandy, Sri Lanka.",
    Page: MissionValuesPage,
  },
  vision: {
    title: "Vision",
    description:
      "Pioneer International Campus vision: digitalizing higher and professional education priorities while contributing to social and economic development in Sri Lanka.",
    Page: VisionPage,
  },
  "virtual-campus-tour": {
    title: "Virtual Campus Tour",
    description:
      "Take a virtual tour of Pioneer International Campus and explore the spaces where learning comes to life.",
    Page: VirtualCampusTourPage,
  },
  "history-and-heritage": {
    title: "Our History & Heritage",
    description:
      "From its founding in 2019 to today, explore the milestones, partnerships, and growth of Pioneer International Campus in Kandy, Sri Lanka.",
    Page: HistoryPage,
  },
  "rankings-and-accreditations": {
    title: "Rankings & Accreditations",
    description:
      "TVEC registration, international university partnerships, awarding bodies, and global recognition for Pioneer International Campus in Kandy, Sri Lanka.",
    Page: AccreditationsPage,
  },
  "research-and-innovation": {
    title: "Research & Innovation",
    description:
      "Explore Pioneer International Campus research areas, including leadership, marketing, finance, digital transformation, supply chain, sustainability, hospitality, and public services in Kandy, Sri Lanka.",
    Page: ResearchPage,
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

async function AboutSubPageContent({ params }: Props) {
  const { slug } = await params;
  const entry = pages[slug];

  if (!entry) notFound();

  const { Page } = entry;
  return <Page />;
}

export default function AboutSubPage({ params }: Props) {
  return (
    <Suspense>
      <AboutSubPageContent params={params} />
    </Suspense>
  );
}
