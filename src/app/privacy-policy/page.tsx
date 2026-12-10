import type { Metadata } from "next";
import PrivacyPolicyPage from "@/components/legal/privacy-policy-page";

export const metadata: Metadata = {
  title: "Privacy and Data Protection Policy | Pioneer International Campus",
  description:
    "How Pioneer International Campus collects, uses, shares, and protects your personal data, and your rights under data protection law.",
};

export default function Page() {
  return <PrivacyPolicyPage />;
}
