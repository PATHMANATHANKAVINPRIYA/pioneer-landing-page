import type { Metadata } from "next";
import ApplyNowPage from "@/components/apply-now/apply-now-page";

export const metadata: Metadata = {
  title: "Apply Now | Pioneer International Campus",
  description: "Register now and start your application to Pioneer International Campus.",
};

export default function Page() {
  return <ApplyNowPage />;
}
