import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Campus Life | Pioneer International Campus",
    template: "%s | Pioneer International Campus",
  },
  description:
    "Discover campus life at Pioneer International Campus in Kandy, Sri Lanka: student life, dining, athletics, housing, organizations, and wellness.",
};

export default function CampusLifeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
