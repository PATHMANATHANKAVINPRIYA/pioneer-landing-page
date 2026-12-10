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
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=80",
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
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1600&q=80",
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
    image:
      "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1600&q=80",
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
    image:
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1600&q=80",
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
    image:
      "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=1600&q=80",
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
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1600&q=80",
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
