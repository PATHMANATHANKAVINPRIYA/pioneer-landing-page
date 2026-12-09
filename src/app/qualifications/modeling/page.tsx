import type { Metadata } from "next";
import ModelingPage from "@/components/qualifications/modeling-page";

export const metadata: Metadata = {
  title: "Modeling | Qualifications | Pioneer International Campus",
  description:
    "Explore the Diploma in Professional Modeling at Pioneer International Campus. The Level 3 qualifications improve subject knowledge and study skills, and prepare learners for undergraduate courses at UK universities.",
};

export default function Page() {
  return <ModelingPage />;
}
