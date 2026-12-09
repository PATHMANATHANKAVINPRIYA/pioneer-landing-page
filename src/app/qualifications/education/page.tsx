import type { Metadata } from "next";
import EducationPage from "@/components/qualifications/education-page";

export const metadata: Metadata = {
  title: "Education | Qualifications | Pioneer International Campus",
  description:
    "Explore Education qualifications at Pioneer International Campus, including the Level 5 Education HND pathway and the Level 7 Diploma in Educational Management and Leadership postgraduate pathway.",
};

export default function Page() {
  return <EducationPage />;
}
