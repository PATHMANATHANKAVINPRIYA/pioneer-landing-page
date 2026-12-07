import type { Metadata } from "next";
import AccreditationsPage from "@/components/accreditations-page";

export const metadata: Metadata = {
  title: "Rankings & Accreditations | Pioneer International Campus",
  description:
    "TVEC registration, international university partnerships, awarding bodies, and global recognition for Pioneer International Campus in Kandy, Sri Lanka.",
};

export default function Page() {
  return <AccreditationsPage />;
}
