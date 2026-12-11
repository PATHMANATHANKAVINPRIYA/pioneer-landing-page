import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense, type ComponentType } from "react";
import AlumniNetworkPage from "@/components/community/alumni-network-page";
import EventsCalendarPage from "@/components/community/events-calendar-page";
import NewsPage from "@/components/community/news-page";
import StudentAchievementsPage from "@/components/community/student-achievements-page";
import StudentClubPage from "@/components/community/student-club-page";
import StudentOrganizationsPage from "@/components/community/student-organizations-page";

type CommunityEntry = {
  title: string;
  description: string;
  Page: ComponentType;
};

const pages: Record<string, CommunityEntry> = {
  "student-achievements": {
    title: "Student Achievements",
    description: "Celebrating the talent, dedication, and achievements that set our students apart.",
    Page: StudentAchievementsPage,
  },
  news: {
    title: "News",
    description: "Stay connected with the latest stories, updates, and moments from the Pioneer community.",
    Page: NewsPage,
  },
  "alumni-network": {
    title: "Alumni Network",
    description: "One Pioneer journey, a lifetime of connections, influence, and opportunity.",
    Page: AlumniNetworkPage,
  },
  "events-calendar": {
    title: "Events Calendar",
    description:
      "Discover inspiring events, meaningful connections, and experiences that bring the Pioneer community together.",
    Page: EventsCalendarPage,
  },
  "student-organizations": {
    title: "Student Organizations",
    description: "Find your circle, follow your passions, and turn campus connections into lasting experiences.",
    Page: StudentOrganizationsPage,
  },
  "student-club": {
    title: "Student Club",
    description: "Join student clubs at Pioneer International Campus to connect, create, and make the most of campus life.",
    Page: StudentClubPage,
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

async function CommunitySubPageContent({ params }: Props) {
  const { slug } = await params;
  const entry = pages[slug];

  if (!entry) notFound();

  const { Page } = entry;
  return <Page />;
}

export default function CommunitySubPage({ params }: Props) {
  return (
    <Suspense>
      <CommunitySubPageContent params={params} />
    </Suspense>
  );
}
