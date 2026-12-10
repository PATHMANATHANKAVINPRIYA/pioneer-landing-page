import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import StudyAbroadCountryPage, { type StudyAbroadCountry } from "@/components/study-abroad/study-abroad-country-page";

const countries: Record<string, StudyAbroadCountry> = {
  australia: {
    slug: "australia",
    name: "Australia",
    title: "Study in Australia",
    description:
      "Experience world-class education, a welcoming culture, and exciting opportunities in Australia.",
    image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1600&q=80",
    highlights: [
      "Globally recognized universities and qualifications",
      "Multicultural cities and student-friendly communities",
      "Opportunities for practical learning and career growth",
      "High quality of life and vibrant campus experiences",
    ],
  },
  uk: {
    slug: "uk",
    name: "UK",
    title: "Study in the UK",
    description:
      "Discover internationally respected education and rich academic traditions in the United Kingdom.",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1600&q=80",
    highlights: [
      "Internationally respected degrees and institutions",
      "Strong academic heritage and modern learning environments",
      "Diverse student communities and global connections",
      "Pathways that support academic and career ambitions",
    ],
  },
  canada: {
    slug: "canada",
    name: "Canada",
    title: "Study in Canada",
    description:
      "Build your future in Canada with quality education, diversity, and a supportive environment.",
    image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1600&q=80",
    highlights: [
      "High-quality education and welcoming communities",
      "Safe, diverse, and student-focused cities",
      "Strong pathways for learning and career development",
      "A great environment for international students",
    ],
  },
};

type Props = { params: Promise<{ country: string }> };

export function generateStaticParams() {
  return Object.keys(countries).map((country) => ({ country }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { country } = await params;
  const data = countries[country];
  if (!data) return {};
  return { title: data.title, description: data.description };
}

async function StudyAbroadCountryContent({ params }: Props) {
  const { country } = await params;
  const data = countries[country];
  if (!data) notFound();
  return <StudyAbroadCountryPage country={data} />;
}

export default function Page({ params }: Props) {
  return (
    <Suspense>
      <StudyAbroadCountryContent params={params} />
    </Suspense>
  );
}
