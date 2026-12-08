import type { Metadata } from "next";
import HattonBranchPage from "@/components/branches/hatton-branch-page";

export const metadata: Metadata = {
  title: "Hatton Branch | Pioneer International Campus",
  description:
    "Pioneer International Campus Hatton branch is now open. Explore diploma programmes and apply now.",
};

export default function Page() {
  return <HattonBranchPage />;
}
