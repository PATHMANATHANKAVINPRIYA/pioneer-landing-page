import type { Metadata } from "next";
import IeltsPage from "@/components/language-studies/ielts-page";

export const metadata: Metadata = {
  title: "IELTS | Pioneer International Campus",
  description:
    "Prepare for IELTS at Pioneer International Campus with focused training for Listening, Speaking, Reading, and Writing.",
};

export default function Page() {
  return <IeltsPage />;
}
