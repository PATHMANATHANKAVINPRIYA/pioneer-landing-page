import type { Metadata } from "next";
import FocusAreasIndexPage from "@/components/research/focus-areas-index-page";

export const metadata: Metadata = {
  title: "Research Focus Areas | Pioneer International Campus",
  description: "Explore Pioneer research focus areas across AI, sustainability, biomedical sciences, quantum computing, global health, and space exploration.",
};

export default function Page() {
  return <FocusAreasIndexPage />;
}
