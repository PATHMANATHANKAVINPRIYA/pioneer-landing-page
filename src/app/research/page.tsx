import type { Metadata } from "next";
import ResearchOverviewPage from "@/components/research/research-overview-page";

export const metadata: Metadata = {
  title: "Research Overview | Pioneer International Campus",
  description:
    "Explore ideas, challenge possibilities, and create knowledge that shapes a better future at Pioneer International Campus.",
};

export default function Page() {
  return <ResearchOverviewPage />;
}
