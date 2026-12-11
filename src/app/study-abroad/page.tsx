import type { Metadata } from "next";
import StudyAbroadPage from "@/components/study-abroad/study-abroad-page";

export const metadata: Metadata = {
  title: "Study Abroad | Pioneer International Campus",
  description:
    "Start your global education journey with Pioneer International Campus. Explore study destinations in Australia, UK, and Canada.",
};

export default function Page() {
  return <StudyAbroadPage />;
}
