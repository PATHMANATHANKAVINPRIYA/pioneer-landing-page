import type { Metadata } from "next";
import MissionValuesPage from "@/components/mission-values-page";

export const metadata: Metadata = {
  title: "Mission & Values | Pioneer International Campus",
  description:
    "The mission, vision, and core values that guide Pioneer International Campus in Kandy, Sri Lanka.",
};

export default function Page() {
  return <MissionValuesPage />;
}
