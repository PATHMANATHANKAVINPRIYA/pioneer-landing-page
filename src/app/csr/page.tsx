import type { Metadata } from "next";
import CsrPage from "@/components/csr/csr-page";

export const metadata: Metadata = {
  title: "CSR | Pioneer International Campus",
  description:
    "Corporate Social Responsibility initiatives at Pioneer International Campus, supporting communities through meaningful projects and student-led action.",
};

export default function Page() {
  return <CsrPage />;
}
