import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense, type ComponentType } from "react";
import FeaturedResearchProjectsPage from "@/components/research/featured-research-projects-page";
import FundingOpportunitiesPage from "@/components/research/funding-opportunities-page";
import IndustryPartnershipsPage from "@/components/research/industry-partnerships-page";
import InnovationHubPage from "@/components/research/innovation-hub-page";
import PublicationsPage from "@/components/research/publications-page";
import ResearchCentersPage from "@/components/research/research-centers-page";

type ResearchEntry = {
  title: string;
  description: string;
  Page: ComponentType;
};

const pages: Record<string, ResearchEntry> = {
  "featured-research-projects": {
    title: "Featured Research Projects",
    description:
      "Explore featured research projects at Pioneer International Campus, from climate modeling to neural interfaces and quantum cryptography.",
    Page: FeaturedResearchProjectsPage,
  },
  publications: {
    title: "Publications",
    description:
      "Discover research, insights, and academic work that contribute to new knowledge and meaningful progress.",
    Page: PublicationsPage,
  },
  "funding-opportunities": {
    title: "Funding Opportunities",
    description:
      "Unlock new possibilities with funding, grants, and support for impactful research.",
    Page: FundingOpportunitiesPage,
  },
  "research-centers": {
    title: "Research Centers",
    description:
      "Specialized spaces where focused research, collaboration, and innovation come together.",
    Page: ResearchCentersPage,
  },
  "industry-partnerships": {
    title: "Industry Partnerships",
    description:
      "Connecting education with industry to create ideas, opportunities, and impact beyond the classroom.",
    Page: IndustryPartnershipsPage,
  },
  "innovation-hub": {
    title: "Innovation Hub",
    description:
      "Turning bold ideas into innovative ventures, meaningful solutions, and tomorrow's opportunities.",
    Page: InnovationHubPage,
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

async function ResearchSubPageInner({ params }: Props) {
  const { slug } = await params;
  const entry = pages[slug];

  if (!entry) notFound();

  const { Page } = entry;
  return <Page />;
}

export default function ResearchSubPage({ params }: Props) {
  return (
    <Suspense>
      <ResearchSubPageInner params={params} />
    </Suspense>
  );
}
