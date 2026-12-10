import type { Metadata } from "next";
import TermsAndConditionsPage from "@/components/legal/terms-and-conditions-page";

export const metadata: Metadata = {
  title: "Terms & Conditions | Pioneer International Campus",
  description:
    "Terms and conditions for using the Pioneer International Campus website and for applying to and studying with Pioneer.",
};

export default function Page() {
  return <TermsAndConditionsPage />;
}
