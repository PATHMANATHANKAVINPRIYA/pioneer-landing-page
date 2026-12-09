import type { Metadata } from "next";
import ProgrammesPage from "@/components/programmes/programmes-page";

export const metadata: Metadata = {
  title: "Programmes | Pioneer International Campus",
  description:
    "Explore programmes at Pioneer International Campus across Business, Computing, Accountancy, Education, Health, Language, and Modeling.",
};

export default function Page() {
  return <ProgrammesPage />;
}
