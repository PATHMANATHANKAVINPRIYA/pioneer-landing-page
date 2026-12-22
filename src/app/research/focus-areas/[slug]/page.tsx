import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import FocusAreaPage, { type FocusArea } from "@/components/research/focus-area-page";

const areas: Record<string, FocusArea> = {
  "artificial-intelligence": {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    subtitle: "AI & Machine Learning",
    description:
      "Driving intelligent innovation through advanced AI research, machine learning, and human-centered technologies designed to solve real-world challenges.",
    funding: "$450M",
    publications: "800+",
    image: "/images/research/artificial-intelligence.jpg",
    gif: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Rotating_earth_%28large%29.gif",
  },
  "climate-sustainability": {
    slug: "climate-sustainability",
    title: "Climate & Sustainability",
    subtitle: "Sustainable Solutions",
    description:
      "Advancing sustainable solutions through climate research, environmental innovation, and technologies that support a resilient future.",
    funding: "$380M",
    publications: "650+",
    image: "/images/research/climate-sustainability.jpg",
    gif: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Rotating_earth_%28large%29.gif",
  },
  "biomedical-sciences": {
    slug: "biomedical-sciences",
    title: "Biomedical Sciences",
    subtitle: "Health & Discovery",
    description:
      "Transforming biomedical research into new possibilities across cancer biology, genetics, diagnostics, and personalized healthcare.",
    funding: "$520M",
    publications: "1,200+",
    image: "/images/research/biomedical-sciences.jpg",
    gif: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Rotating_earth_%28large%29.gif",
  },
  "quantum-computing": {
    slug: "quantum-computing",
    title: "Quantum Computing",
    subtitle: "Next-Generation Computing",
    description:
      "Pioneering quantum technologies to transform computing, solve complex challenges, and shape the future of digital innovation.",
    funding: "$280M",
    publications: "350+",
    image: "/images/research/quantum-computing.jpg",
    gif: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Rotating_earth_%28large%29.gif",
  },
  "global-health": {
    slug: "global-health",
    title: "Global Health",
    subtitle: "Health for All",
    description:
      "Advancing global healthcare through innovative research, disease prevention, and solutions that improve health outcomes worldwide.",
    funding: "$340M",
    publications: "480+",
    image: "/images/research/global-health.jpg",
    gif: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Rotating_earth_%28large%29.gif",
  },
  "space-exploration": {
    slug: "space-exploration",
    title: "Space Exploration",
    subtitle: "Beyond Earth",
    description:
      "Contributing to NASA missions and advancing space science and technology.",
    funding: "$190M",
    publications: "280+",
    image: "/images/research/space-exploration.jpg",
    gif: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Rotating_earth_%28large%29.gif",
  },
};

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(areas).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = areas[slug];
  if (!area) return {};
  return { title: area.title, description: area.description };
}

async function FocusAreaRouteContent({ params }: Props) {
  const { slug } = await params;
  const area = areas[slug];
  if (!area) notFound();
  return <FocusAreaPage area={area} />;
}

export default function FocusAreaRoute({ params }: Props) {
  return (
    <Suspense>
      <FocusAreaRouteContent params={params} />
    </Suspense>
  );
}
