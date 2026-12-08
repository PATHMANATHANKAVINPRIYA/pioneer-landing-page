import type { Metadata } from "next";
import BranchesPage from "@/components/branches/branches-page";

export const metadata: Metadata = {
  title: "Branch Network | Pioneer International Campus",
  description: "Explore Pioneer International Campus branches. Main campus in Kandy and now open in Hatton.",
};

export default function Page() {
  return <BranchesPage />;
}
