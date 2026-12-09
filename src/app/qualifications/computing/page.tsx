import type { Metadata } from "next";
import ComputingPage from "@/components/qualifications/computing-page";

export const metadata: Metadata = {
  title: "Computing | Qualifications | Pioneer International Campus",
  description:
    "Explore Computing qualifications at Pioneer International Campus, including certificates in Information Communication Technology, MCSA 70-740, web design and graphic designing, diplomas, Level 4/5 HND pathways in cyber security, information technology and networking, and the BSc (Hons) in Management Information Technology degree.",
};

export default function Page() {
  return <ComputingPage />;
}
