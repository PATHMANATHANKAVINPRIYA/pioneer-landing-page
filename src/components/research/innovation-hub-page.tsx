import Image from "next/image";
import { CircleCheck, Lightbulb, Rocket, ShieldCheck, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const highlights = [
  { title: "Startup Launch Support", description: "Guidance and resources that help turn research and ideas into ventures.", Icon: Rocket, tone: "blue" },
  { title: "Commercialization", description: "Support for transforming technologies into practical, market-ready solutions.", Icon: TrendingUp, tone: "green" },
  { title: "Industry Collaboration", description: "Meaningful partnerships that connect innovation with real-world needs.", Icon: Lightbulb, tone: "blue" },
  { title: "Protected Innovation", description: "A culture that encourages new ideas and supports patents and intellectual growth.", Icon: ShieldCheck, tone: "green" },
] as const;

const stats = [
  { value: "250+", label: "Startups Launched", tone: "blue" },
  { value: "1,200+", label: "Patents Filed", tone: "green" },
  { value: "300+", label: "Industry Partners", tone: "blue" },
  { value: "$120M/year", label: "Licensing Revenue", tone: "green" },
] as const;

const facts = [
  "250+ Startups launched through Pioneer research",
  "$750M+ Venture funding raised by alumni-led companies",
  "75+ Patents filed annually",
  "100+ Strategic partnerships with leading global companies",
];

const TEXT = { blue: "text-pioneer-brand", green: "text-green-text" };
const CHIP = {
  blue: "bg-primary/10 text-pioneer-brand",
  green: "bg-success/10 text-green-text",
};

export default function InnovationHubPage() {
  return (
    <main>
      {/* Hero: gradient background, text left, photo right */}
      <section
        className="bg-gradient-to-br from-secondary via-muted to-background px-4 py-10 sm:px-8 sm:py-14"
        aria-labelledby="innovation-hub-heading"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="home-kicker m-0 mb-4 inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Research &amp; Innovation
            </p>
            <h1
              id="innovation-hub-heading"
              className="m-0 text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
            >
              Innovation Hub
            </h1>
            <p className="mb-0 mt-5 max-w-md text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
              Turning bold ideas into innovative ventures, meaningful solutions, and tomorrow&apos;s opportunities.
            </p>
            <div className="mt-6 flex gap-1.5" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-primary" />
              <span className="h-1 w-10 rounded-full bg-success" />
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-pioneer-border shadow-md">
            <Image
              src="/images/pioneer-learning-hero.png"
              alt="Students and faculty collaborating at the Innovation Hub"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="innovation-impact-heading">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Badge variant="secondary" className="bg-success/15 text-green-text">
              Entrepreneurship &amp; Startup Development
            </Badge>
            <h2
              id="innovation-impact-heading"
              className="mb-0 mt-4 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
            >
              Pioneer Innovation Hub
            </h2>
            <p className="mb-0 mt-4 max-w-xl text-base leading-relaxed text-pioneer-text text-pretty">
              Our Innovation Hub turns groundbreaking research into real-world impact by empowering students and faculty to launch startups, commercialize technologies, and build meaningful industry partnerships.
            </p>
            <ul className="m-0 mt-6 flex list-none flex-col gap-2.5 p-0 text-sm leading-relaxed text-pioneer-text">
              {facts.map((fact, i) => (
                <li key={fact} className="flex items-start gap-2.5">
                  <CircleCheck
                    aria-hidden="true"
                    className={`mt-0.5 size-4 shrink-0 ${i % 2 === 0 ? "text-pioneer-brand" : "text-green-text"}`}
                  />
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
            <CardContent className="p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="m-0 text-xs font-semibold uppercase tracking-wide text-pioneer-heading">By The Numbers</p>
                <span className="h-1 w-8 rounded-full bg-success" aria-hidden="true" />
              </div>
              <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0">
                {stats.map(({ value, label, tone }) => (
                  <li key={label} className="rounded-xl border border-pioneer-border bg-muted px-4 py-4">
                    <p className={`m-0 text-2xl font-bold leading-tight ${TEXT[tone]}`}>{value}</p>
                    <p className="m-0 mt-1 text-xs leading-snug text-pioneer-text">{label}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <ul className="mx-auto mt-10 grid max-w-6xl list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ title, description, Icon, tone }) => (
            <li key={title}>
              <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md">
                <CardContent className="flex h-full flex-col gap-3 p-5">
                  <span className={`inline-flex size-9 items-center justify-center rounded-lg ${CHIP[tone]}`}>
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{title}</h3>
                  <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}