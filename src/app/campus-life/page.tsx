import type { Metadata } from "next";
import CampusLifePage from "@/components/campus-life/campus-life-page";

export const metadata: Metadata = {
  title: "Campus Life Overview | Pioneer International Campus",
  description:
    "Discover a vibrant campus experience at Pioneer International Campus where learning, connections, and memorable moments come together.",
};

export default function Page() {
  return <CampusLifePage />;
}
