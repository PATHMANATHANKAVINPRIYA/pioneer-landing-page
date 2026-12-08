import type { Metadata } from "next";
import JapanJftSswPage from "@/components/language-studies/japan-jft-ssw-page";

export const metadata: Metadata = {
  title: "Japan JFT SSW Exam | Pioneer International Campus",
  description:
    "Prepare for Japan JFT and SSW pathways with Japanese language education, exam preparation, and placement support.",
};

export default function Page() {
  return <JapanJftSswPage />;
}
