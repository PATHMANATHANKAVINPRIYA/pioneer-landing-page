import type { Metadata } from "next";
import StudentOrganizationsPage from "@/components/campus-life/student-organizations-page";

export const metadata: Metadata = {
  title: "Student Organizations",
  description:
    "Find your community, discover new interests, and create lasting connections beyond the classroom at Pioneer International Campus.",
};

export default function StudentOrganizationsRoute() {
  return <StudentOrganizationsPage />;
}
