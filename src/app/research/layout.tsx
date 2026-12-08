import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Research & Innovation | Pioneer International Campus",
    template: "%s | Pioneer International Campus",
  },
  description:
    "Explore research and innovation at Pioneer International Campus: publications, funding opportunities, research centers, industry partnerships, and the innovation hub.",
};

export default function ResearchLayout({ children }: { children: React.ReactNode }) {
  return <div className="bg-background font-sans text-foreground">{children}</div>;
}
