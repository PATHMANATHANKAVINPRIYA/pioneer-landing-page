import Image from "next/image";
import {
  ArrowRight,
  Building2,
  FlaskConical,
  Library,
  Network,
  Rocket,
  Users,
  FolderKanban,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const centers = [
  { title: "Focused Research Spaces", description: "Dedicated environments built for deep inquiry, experimentation, and discovery.", Icon: Building2, tone: "blue" },
  { title: "Collaborative Innovation", description: "Places where students, faculty, and partners work together to solve real-world challenges.", Icon: Users, tone: "green" },
  { title: "Specialized Facilities", description: "Resources and labs that support practical research across emerging and established fields.", Icon: FlaskConical, tone: "blue" },
  { title: "Connected Networks", description: "Centers that link disciplines, ideas, and industry for greater impact.", Icon: Network, tone: "green" },
] as const;

// Only pages that already exist in the header menu. Change the hrefs to your real routes.
const related = [
  { title: "Research Resources", href: "#research-resources", Icon: Library },
  { title: "Featured Research Projects", href: "#featured-research-projects", Icon: FolderKanban },
  { title: "Pioneer Innovation Hub", href: "#pioneer-innovation-hub", Icon: Rocket },
] as const;

const CHIP = {
  blue: "bg-primary/10 text-primary",
  green: "bg-success/10 text-success",
};

export default function ResearchCentersPage() {
  return (
    <main>
      {/* Hero */}
      <section
        className="bg-gradient-to-br from-secondary via-muted to-background px-4 py-10 sm:px-8 sm:py-14"
        aria-labelledby="centers-heading"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="home-kicker m-0 mb-4 inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Research &amp; Innovation
            </p>
            <h1
              id="centers-heading"
              className="m-0 font-serif text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
            >
              Research Centers
            </h1>
            <p className="mb-0 mt-5 max-w-md text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
              Specialized spaces where focused research, collaboration, and innovation come together.
            </p>
            <div className="mt-6 flex gap-1.5" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-primary" />
              <span className="h-1 w-10 rounded-full bg-success" />
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-pioneer-border shadow-md">
            <Image
              src="/images/research-centers-hero.jpg"
              alt="Researchers collaborating around a table with laptops"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="border-t border-pioneer-border bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="centers-overview-heading">
        <div className="mx-auto max-w-6xl">
          <Badge variant="secondary" className="bg-success/15 text-success">
            200+ Innovation &amp; Research Hubs
          </Badge>
          <h2
            id="centers-overview-heading"
            className="mb-0 mt-4 font-serif text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            Where Collaboration Drives Discovery
          </h2>
          <p className="mb-0 mt-4 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty">
            Our research centers bring people, ideas, and resources together to explore challenges and create solutions that matter.
          </p>

          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
            {centers.map(({ title, description, Icon, tone }) => (
              <li key={title}>
                <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md">
                  <CardContent className="flex h-full flex-col gap-3 p-6">
                    <span className={cn("inline-flex size-10 items-center justify-center rounded-lg", CHIP[tone])}>
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <h3 className="m-0 text-lg font-semibold leading-snug text-pioneer-heading">{title}</h3>
                    <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Explore more: links to existing pages */}
      <section className="bg-background px-4 py-12 sm:px-8 sm:py-16" aria-labelledby="centers-related-heading">
        <div className="mx-auto max-w-6xl">
          <h2
            id="centers-related-heading"
            className="m-0 font-serif text-2xl font-bold text-pioneer-heading sm:text-3xl"
          >
            Explore more
          </h2>
          <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-3">
            {related.map(({ title, href, Icon }) => (
              <li key={title}>
                <a
                  href={href}
                  className="group flex h-full items-center gap-3 rounded-xl border border-pioneer-border bg-card p-4 no-underline shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="flex-1 text-sm font-semibold text-pioneer-heading">{title}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 text-pioneer-text transition-transform group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-pioneer-to px-4 py-12 text-pioneer-foreground sm:px-8 sm:py-16" aria-labelledby="centers-cta-heading">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 id="centers-cta-heading" className="m-0 font-serif text-3xl font-bold text-white text-balance">
              Be part of the research community
            </h2>
            <p className="mb-0 mt-2 max-w-xl text-white/85 text-pretty">
              Connect with our centers, explore focus areas, and take part in work that matters.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#join-our-research-community"
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "no-underline")}
            >
              Join Our Research Community
            </a>
            <a
              href="#research-focus-areas"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/40 bg-transparent text-white no-underline hover:bg-white/10 hover:text-white"
              )}
            >
              Explore Focus Areas
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}