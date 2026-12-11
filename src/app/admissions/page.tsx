import type { Metadata } from "next";
import AdmissionsOverviewPage from "@/components/admissions/admissions-overview-page";

export const metadata: Metadata = {
  title: "How to Apply | Pioneer International Campus",
  description:
    "Take the first step toward your future with a simple and guided application process at Pioneer International Campus.",
};

export default function Page() {
  return <AdmissionsOverviewPage />;
}
