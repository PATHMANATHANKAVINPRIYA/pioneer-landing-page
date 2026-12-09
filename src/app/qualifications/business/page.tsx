import type { Metadata } from "next";
import BusinessPage from "@/components/qualifications/business-page";

export const metadata: Metadata = {
  title: "Business | Qualifications | Pioneer International Campus",
  description:
    "Explore Business qualifications at Pioneer International Campus, including the Diploma in Business Management, the Level 4/5 Diploma in Business Management HND pathway, the Bachelor of Business Administration (Hons) degree, and postgraduate Level 7 diplomas, MBA pathways, and the Doctor of Business Administration (DBA).",
};

export default function Page() {
  return <BusinessPage />;
}
