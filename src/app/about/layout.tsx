import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "About Us | Pioneer International Campus",
    template: "%s | Pioneer International Campus",
  },
  description:
    "Learn about Pioneer International Campus in Kandy, Sri Lanka: our mission, values, history, accreditations, and research.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
