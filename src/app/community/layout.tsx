import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Community | Pioneer International Campus",
    template: "%s | Pioneer International Campus",
  },
  description:
    "Discover the Pioneer community: student achievements, news, alumni, events, organizations, and connections that last a lifetime.",
};

export default function CommunityLayout({ children }: { children: React.ReactNode }) {
  return <div className="bg-background font-sans text-foreground">{children}</div>;
}
