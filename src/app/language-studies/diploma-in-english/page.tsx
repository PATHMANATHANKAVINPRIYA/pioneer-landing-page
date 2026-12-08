import type { Metadata } from "next";
import DiplomaInEnglishPage from "@/components/language-studies/diploma-in-english-page";

export const metadata: Metadata = {
  title: "Diploma in English | Pioneer International Campus",
  description:
    "Enhance your English reading, writing, listening, and speaking skills with the Diploma in English at Pioneer International Campus.",
};

export default function Page() {
  return <DiplomaInEnglishPage />;
}
