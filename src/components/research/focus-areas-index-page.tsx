import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const areas = [
  { title: "Artificial Intelligence", href: "/research/focus-areas/artificial-intelligence", description: "AI research, machine learning, and human-centered technologies solving real-world challenges." },
  { title: "Climate & Sustainability", href: "/research/focus-areas/climate-sustainability", description: "Climate research and sustainable innovation for a resilient future." },
  { title: "Biomedical Sciences", href: "/research/focus-areas/biomedical-sciences", description: "Research across cancer biology, genetics, diagnostics, and personalized healthcare." },
  { title: "Quantum Computing", href: "/research/focus-areas/quantum-computing", description: "Quantum technologies transforming computing and complex problem-solving." },
  { title: "Global Health", href: "/research/focus-areas/global-health", description: "Research improving health outcomes through prevention and innovative solutions." },
  { title: "Space Exploration", href: "/research/focus-areas/space-exploration", description: "Advancing space science, technology, and mission-focused research." },
];

export default function FocusAreasIndexPage() {
  return (
    <main id="main-content">
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <p className="home-kicker m-0 mb-4">Research & Innovation</p>
          <h1 className="m-0 max-w-4xl text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl">
            Research Focus Areas
          </h1>
          <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            Explore the key areas where Pioneer research is creating knowledge, innovation, and impact.
          </p>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <Badge variant="secondary" className="bg-success/15 text-green-text">Focus Areas</Badge>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((area) => (
              <Card key={area.href} className="h-full gap-0 border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
                <Link href={area.href} className="group flex h-full flex-col no-underline">
                  <CardContent className="flex h-full flex-col gap-3 p-6">
                    <h2 className="m-0 text-xl font-semibold leading-snug text-pioneer-heading">{area.title}</h2>
                    <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty">{area.description}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-pioneer-brand">
                      Explore
                      <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                    </span>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
