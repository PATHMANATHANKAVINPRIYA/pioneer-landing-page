import type { Metadata } from "next";
import AccountancyPage from "@/components/qualifications/accountancy-page";

export const metadata: Metadata = {
  title: "Accountancy | Qualifications | Pioneer International Campus",
  description:
    "Explore Accountancy qualifications at Pioneer International Campus, including the Diploma in Computerized Accounting, the Level 4/5 Accounting and Finance HND pathway, and the Level 7 Accounting and Finance postgraduate pathway.",
};

export default function Page() {
  return <AccountancyPage />;
}
