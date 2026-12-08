import type { Metadata } from "next";
import LanguageStudiesPage from "@/components/language-studies/language-studies-page";

export const metadata: Metadata = {
  title: "Language Studies | Pioneer International Campus",
  description:
    "Explore language studies at Pioneer International Campus, including Diploma in English, IELTS, and Japan JFT programmes.",
};

export default function Page() {
  return <LanguageStudiesPage />;
}
