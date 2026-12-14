import Image from "next/image";
import { Coffee, Salad, UtensilsCrossed, Users, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

type Highlight = {
  title: string;
  description: string;
  Icon: LucideIcon;
  tone: "blue" | "green";
};

const highlights: Highlight[] = [
  {
    title: "Convenient Options",
    description: "Grab a meal or a quick refreshment between classes with options that fit a busy student schedule.",
    Icon: UtensilsCrossed,
    tone: "blue",
  },
  {
    title: "Welcoming Spaces",
    description: "Relax, recharge, and catch up with friends in comfortable spaces designed for everyday campus life.",
    Icon: Users,
    tone: "green",
  },
  {
    title: "Fresh & Balanced",
    description: "Enjoy a variety of food and refreshment choices that support a balanced and active student routine.",
    Icon: Salad,
    tone: "green",
  },
  {
    title: "Social Hubs",
    description: "Dining areas bring students together, creating natural spaces for conversation and connection.",
    Icon: Coffee,
    tone: "blue",
  },
];

const iconTone = {
  blue: "bg-primary/10 text-pioneer-brand group-hover:bg-primary group-hover:text-primary-foreground",
  green: "bg-success/15 text-green-text group-hover:bg-success group-hover:text-success-foreground",
} as const;

function DiningHero() {
  return (
    <section className="bg-muted px-4 pb-10 pt-10 sm:px-8 sm:pb-14 sm:pt-16" aria-labelledby="dining-heading">
      <div className="mx-auto flex max-w-7xl flex-col items-center">
        <Badge variant="secondary" className="home-reveal mb-4 gap-2 bg-success/15 px-3 py-1 text-xs font-semibold text-green-text">
          <span className="relative flex size-1.5" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-1.5 rounded-full bg-success" />
          </span>
          Campus Life
        </Badge>
        <h1
          id="dining-heading"
          className="home-reveal home-reveal-delay-1 m-0 max-w-4xl text-center text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
        >
          Dining Services
        </h1>
        <p className="home-reveal home-reveal-delay-2 mb-0 mt-5 max-w-xl text-center text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
          Enjoy convenient dining options and welcoming spaces designed to keep campus life fresh and connected.
        </p>
        <div className="home-reveal home-reveal-delay-2 mt-6 flex items-center gap-2" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-primary" />
          <span className="h-1 w-10 rounded-full bg-success" />
        </div>

        <div className="home-reveal home-reveal-delay-2 group relative mt-10 aspect-[16/7] w-full overflow-hidden rounded-3xl shadow-lg sm:mt-12">
          <Image
            src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1600&q=80"
            alt="Students eating and talking at wooden tables in a bright campus cafe with large windows overlooking greenery"
            fill
            priority
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-transparent"
          />
        </div>
      </div>
    </section>
  );
}

function DiningHighlights() {
  return (
    <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="dining-highlights-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mv-reveal relative overflow-hidden rounded-3xl bg-success px-6 py-8 text-success-foreground sm:px-10 sm:py-10">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-success-foreground/10 motion-safe:animate-pulse"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-14 left-1/3 size-32 rounded-full bg-success-foreground/5 motion-safe:animate-pulse"
          />
          <div className="relative grid items-center gap-5 md:grid-cols-[1.2fr_1fr] md:gap-10">
            <div>
              <p className="m-0 mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-success-foreground/80">
                Food &amp; Refreshments
              </p>
              <h2
                id="dining-highlights-heading"
                className="m-0 text-3xl font-bold leading-tight text-balance sm:text-4xl"
              >
                A Better Everyday Campus Experience
              </h2>
            </div>
            <p className="m-0 text-sm leading-relaxed text-success-foreground/90 text-pretty sm:text-base">
              Discover convenient dining and refreshment options that complement everyday campus life at Pioneer
              International Campus.
            </p>
          </div>
        </div>

        <ul className="m-0 mt-5 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
          {highlights.map(({ title, description, Icon, tone }) => (
            <li key={title} className="mv-reveal">
              <Card className="group h-full gap-0 border-pioneer-border py-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <CardContent className="flex h-full items-start gap-4 p-5">
                  <span
                    className={`inline-flex size-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0 ${iconTone[tone]}`}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{title}</h3>
                    <p className="mb-0 mt-1.5 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function DiningServicesPage() {
  return (
    <main id="main-content">
      <DiningHero />
      <DiningHighlights />
    </main>
  );
}