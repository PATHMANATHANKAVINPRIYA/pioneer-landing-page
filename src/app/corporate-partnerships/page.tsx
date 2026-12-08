import type { Metadata } from "next";
import CorporatePartnershipsPage from "@/components/corporate-partnerships/corporate-partnerships-page";

export const metadata: Metadata = {
  title: "Corporate Partnerships | Pioneer International Campus",
  description:
    "Discover Pioneer International Campus corporate partnerships, including collaborations with Lions International District 306C1 and Lanka Business Ring.",
};

export default function Page() {
  return <CorporatePartnershipsPage />;
}
