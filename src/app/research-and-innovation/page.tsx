import type { Metadata } from "next";
import ResearchPage from "@/components/research-page";

export const metadata: Metadata = {
  title: "Research & Innovation | Pioneer International Campus",
  description:
    "Explore the twelve research focus domains at Pioneer International Campus, from leadership and finance to digital transformation and sustainability.",
};

export default function Page() {
  return <ResearchPage />;
}
