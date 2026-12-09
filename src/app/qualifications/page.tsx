import type { Metadata } from "next";
import QualificationsPage from "@/components/qualifications/qualifications-page";

export const metadata: Metadata = {
  title: "Qualifications | Pioneer International Campus",
  description:
    "Explore internationally recognized UK qualification pathways at Pioneer International Campus across Business, Computing, Accountancy, Education, Health, Language, and Modeling.",
};

export default function Page() {
  return <QualificationsPage />;
}
