import type { Metadata } from "next";
import HealthPage from "@/components/qualifications/health-page";

export const metadata: Metadata = {
  title: "Health | Qualifications | Pioneer International Campus",
  description:
    "Explore Health qualifications at Pioneer International Campus, including the Certificate in First Aid Training and the Level 4/5 Health and Social Care HND pathway.",
};

export default function Page() {
  return <HealthPage />;
}
