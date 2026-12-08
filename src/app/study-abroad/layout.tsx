import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Study Abroad | Pioneer International Campus",
    template: "%s | Pioneer International Campus",
  },
  description:
    "Explore study abroad opportunities with Pioneer International Campus. Discover pathways to Australia, UK, and Canada.",
};

export default function StudyAbroadLayout({ children }: { children: React.ReactNode }) {
  return <div className="bg-background font-sans text-foreground">{children}</div>;
}
