import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, FlaskConical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export type FocusArea = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  funding: string;
  publications: string;
  image: string;
  gif: string;
};

const areaLinks = [
  { title: "Artificial Intelligence", href: "/research/focus-areas/artificial-intelligence" },
  { title: "Climate & Sustainability", href: "/research/focus-areas/climate-sustainability" },
  { title: "Biomedical Sciences", href: "/research/focus-areas/biomedical-sciences" },
  { title: "Quantum Computing", href: "/research/focus-areas/quantum-computing" },
  { title: "Global Health", href: "/research/focus-areas/global-health" },
  { title: "Space Exploration", href: "/research/focus-areas/space-exploration" },
];

export default function FocusAreaPage({ area }: { area: FocusArea }) {
  return (
    <main id="main-content">
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16" aria-labelledby="focus-area-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <Link
              href="/research"
              className="inline-flex items-center gap-2 text-sm font-medium text-pioneer-brand no-underline"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to Research
            </Link>
            <p className="home-kicker m-0 mb-4 mt-5">Research Focus Area</p>
            <h1
              id="focus-area-heading"
              className="m-0 max-w-3xl text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
            >
              {area.title}
            </h1>
            <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
              {area.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge variant="secondary" className="bg-primary/10 text-pioneer-brand">
                Funding: {area.funding}
              </Badge>
              <Badge variant="secondary" className="bg-success/15 text-green-text">
                Publications: {area.publications}
              </Badge>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-pioneer-border bg-card shadow-sm">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={area.image}
                alt={area.title}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr]">
          <Card className="gap-0 overflow-hidden border-pioneer-border py-0 shadow-sm">
            <CardContent className="p-0">
              <div className="border-b border-pioneer-border bg-muted px-6 py-4">
                <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-pioneer-brand">Research in Motion</p>
                <h2 className="m-0 mt-2 text-2xl font-bold leading-tight text-pioneer-heading">Exploring {area.subtitle}</h2>
              </div>
              <div className="bg-card p-6">
                <div className="overflow-hidden rounded-2xl border border-pioneer-border bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={area.gif}
                    alt={`${area.title} animated visual`}
                    className="h-72 w-full object-cover sm:h-96"
                    loading="lazy"
                  />
                </div>
                <p className="mb-0 mt-4 text-sm leading-relaxed text-pioneer-text text-pretty">
                  {area.description}
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-pioneer-brand">
                    <FlaskConical aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-pioneer-brand">Focus Area</p>
                    <h2 className="m-0 mt-1 text-xl font-bold leading-tight text-pioneer-heading">{area.subtitle}</h2>
                  </div>
                </div>
                <p className="mb-0 mt-4 text-sm leading-relaxed text-pioneer-text text-pretty">
                  Our work in {area.title.toLowerCase()} brings together research, collaboration, and innovation to address real-world challenges and create meaningful impact.
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-muted p-4">
                    <p className="m-0 text-xs font-medium text-pioneer-text">Research Funding</p>
                    <p className="m-0 mt-1 text-2xl font-bold text-pioneer-brand">{area.funding}</p>
                  </div>
                  <div className="rounded-xl bg-muted p-4">
                    <p className="m-0 text-xs font-medium text-pioneer-text">Publications</p>
                    <p className="m-0 mt-1 text-2xl font-bold text-green-text">{area.publications}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-success/15 text-green-text">
                    <BookOpen aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-pioneer-brand">Explore More</p>
                    <h2 className="m-0 mt-1 text-xl font-bold leading-tight text-pioneer-heading">Other Focus Areas</h2>
                  </div>
                </div>
                <ul className="m-0 mt-4 grid list-none gap-2 p-0">
                  {areaLinks
                    .filter((item) => item.href !== `/research/focus-areas/${area.slug}`)
                    .map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="group flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3 text-sm font-medium text-pioneer-heading no-underline transition-colors hover:bg-muted"
                        >
                          <span>{item.title}</span>
                          <ArrowRight aria-hidden="true" className="size-4 text-pioneer-brand transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                        </Link>
                      </li>
                    ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
