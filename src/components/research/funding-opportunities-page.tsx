import Image from "next/image";
import { BadgeDollarSign, GraduationCap, HandCoins, Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const opportunities = [
  { title: "Research Grants", description: "Support for research projects that explore new ideas and deliver practical outcomes.", Icon: BadgeDollarSign, tone: "blue" },
  { title: "Fellowship Programs", description: "Opportunities that help researchers and students grow through focused academic work.", Icon: GraduationCap, tone: "green" },
  { title: "Innovation Support", description: "Funding pathways that help promising concepts develop into real-world solutions.", Icon: Lightbulb, tone: "blue" },
  { title: "Collaborative Funding", description: "Partnership-based support that connects campus research with industry and community needs.", Icon: HandCoins, tone: "green" },
] as const;

const TONES = {
  blue: { border: "border-t-primary", chip: "bg-primary/10 text-pioneer-brand" },
  green: { border: "border-t-success", chip: "bg-success/10 text-green-text" },
};

export default function FundingOpportunitiesPage() {
  return (
    <main id="main-content">
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="funding-heading">
        <div className="mx-auto max-w-5xl text-center">
          <p className="home-kicker m-0 mb-4 inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
            Research &amp; Innovation
          </p>
          <h1
            id="funding-heading"
            className="m-0 text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
          >
            Funding Opportunities
          </h1>
          <p className="mx-auto mb-0 mt-5 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            Unlock new possibilities with funding, grants, and support for impactful research.
          </p>

          <div className="relative mt-8 aspect-[16/8] overflow-hidden rounded-3xl border border-pioneer-border shadow-md sm:aspect-[2.8/1]">
            <Image
              src="/images/funding-opportunities-hero.jpg"
              alt="Researchers collaborating around a table with laptops"
              fill
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="funding-support-heading">
        <div className="mx-auto max-w-5xl">
          <Badge variant="secondary" className="bg-success/15 text-green-text">
            Research Grants &amp; Fellowship Programs
          </Badge>
          <h2
            id="funding-support-heading"
            className="mb-0 mt-4 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            Support for Ideas That Matter
          </h2>
          <p className="mb-0 mt-4 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty">
            We help researchers and students access the resources they need to explore bold questions, develop solutions, and create meaningful impact.
          </p>

          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {opportunities.map(({ title, description, Icon, tone }) => (
              <li key={title}>
                <Card
                  className={`h-full gap-0 overflow-hidden border-pioneer-border border-t-4 py-0 shadow-sm transition-shadow hover:shadow-md ${TONES[tone].border}`}
                >
                  <CardContent className="flex h-full flex-col gap-3 p-5">
                    <span className={`inline-flex size-9 items-center justify-center rounded-lg ${TONES[tone].chip}`}>
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{title}</h3>
                    <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}