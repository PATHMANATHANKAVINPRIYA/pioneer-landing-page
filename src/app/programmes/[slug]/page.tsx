import { redirect } from "next/navigation";

export const instant = false;

const PROGRAMME_REDIRECTS: Record<string, string> = {
  "language-studies": "/qualifications/language",
  language: "/qualifications/language",
};

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(PROGRAMME_REDIRECTS[slug] ?? `/qualifications/${slug}`);
}
