import type { Metadata } from "next";
import AboutPage from "@/components/about/about-page";

export const metadata: Metadata = {
  title: "About Us | Pioneer International Campus",
  description:
    "Learn about Pioneer International Campus in Kandy, Sri Lanka: our mission, values, leadership, campus, and academic partnerships delivering internationally recognised qualifications.",
};

export default function Page() {
  return <AboutPage />;
}
