import type { Metadata } from "next";
import CommunityOverviewPage from "@/components/community/community-overview-page";

export const metadata: Metadata = {
  title: "Communities | Pioneer International Campus",
  description:
    "Connect with inspiring people, explore new interests, and discover a community where you can learn, grow, and make a lasting impact.",
};

export default function Page() {
  return <CommunityOverviewPage />;
}
