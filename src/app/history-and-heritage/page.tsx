import type { Metadata } from "next";
import HistoryPage from "@/components/history-page";

export const metadata: Metadata = {
  title: "Our History & Heritage | Pioneer International Campus",
  description:
    "From its founding in 2019 to today, explore the milestones, partnerships, and growth of Pioneer International Campus in Kandy, Sri Lanka.",
};

export default function Page() {
  return <HistoryPage />;
}
