import type { Metadata } from "next";
import ContactPage from "@/components/contact/contact-page";

export const metadata: Metadata = {
  title: "Contact Us | Pioneer International Campus",
  description:
    "Contact Pioneer International Campus. Find our address, phone numbers, email, and send us an inquiry.",
};

export default function Page() {
  return <ContactPage />;
}
