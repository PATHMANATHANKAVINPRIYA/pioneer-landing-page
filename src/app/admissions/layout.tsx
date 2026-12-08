import type { Metadata } from "next";
import AdmissionsExploreLinks from "@/components/admissions/admissions-explore-links";

export const metadata: Metadata = {
  title: {
    default: "Admissions | Pioneer International Campus",
    template: "%s | Pioneer International Campus",
  },
  description:
    "Apply to Pioneer International Campus. Explore undergraduate and graduate admissions, financial aid, tuition, and support for international students.",
};

export default function AdmissionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background font-sans text-foreground">
      {children}
      <AdmissionsExploreLinks />
    </div>
  );
}
