import Image from "next/image";
import { Activity, Dumbbell, Medal, Trophy, Users, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

type Highlight = {
  title: string;
  description: string;
  Icon: LucideIcon;
  tone: "blue" | "green" | "plain-green" | "plain-blue";
};

const highlights: Highlight[] = [
  {
    title: "Team Spirit",
    description: "Be part of a community that celebrates teamwork, commitment, and the energy of student sport.",
    Icon: Users,
    tone: "blue",
  },
  {
    title: "Active Lifestyle",
    description: "Stay active and healthy through recreational activities and sports that fit around your studies.",
    Icon: Dumbbell,
    tone: "green",
  },
  {
    title: "Confidence & Growth",
    description: "Build discipline, resilience, and confidence on and off the field through athletic participation.",
    Icon: Medal,
    tone: "plain-green",
  },
  {
    title: "Campus Pride",
    description: "Represent Pioneer with pride and create memorable moments through friendly competition and events.",
    Icon: Trophy,
    tone: "plain-blue",
  },
];

const toneStyles = {
  blue: {
    card: "border-primary/10 bg-primary/10",
    icon: "bg-primary text-primary-foreground",
    bar: "bg-primary",
  },
  green: {
    card: "border-success/15 bg-success/10",
    icon: "bg-success text-success-foreground",
    bar: "bg-success",
  },
  "plain-green": {
    card: "border-pioneer-border bg-card",
    icon: "bg-success/15 text-green-text",
    bar: "bg-success",
  },
  "plain-blue": {
    card: "border-pioneer-border bg-card",
    icon: "bg-primary/10 text-pioneer-brand",
    bar: "bg-primary",
  },
} as const;

function AthleticsHero() {
  return (
    <section
      className="bg-brand-surface px-4 py-10 text-primary-foreground sm:px-8 sm:py-16"
      aria-labelledby="athletics-heading"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
        <div className="flex flex-col items-start">
          <Badge className="home-reveal mb-4 gap-2 bg-success px-3 py-1 text-xs font-semibold text-success-foreground hover:bg-success">
            <span className="size-1.5 rounded-full bg-success-foreground" aria-hidden="true" />
            Campus Life
          </Badge>
          <h1
            id="athletics-heading"
            className="home-reveal home-reveal-delay-1 m-0 text-4xl font-bold leading-[1.08] text-balance sm:text-6xl"
          >
            Athletics
          </h1>
          <p className="home-reveal home-reveal-delay-2 mb-0 mt-5 max-w-md text-base leading-relaxed text-primary-foreground/90 text-pretty sm:text-lg">
            Build teamwork, confidence, and campus spirit through sport and active student life.
          </p>
          <div className="mt-6 flex items-center gap-2" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-success" />
            <span className="h-1 w-10 rounded-full bg-primary-foreground" />
          </div>
        </div>
        <div className="home-reveal home-reveal-delay-2 relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
          <Image
            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1600&q=80"
            alt="Students playing badminton and basketball on an outdoor sports court beside the campus sports complex"
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function AthleticsHighlights() {
  return (
    <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="athletics-highlights-heading">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
        <div className="flex flex-col items-start">
          <p className="home-kicker m-0 mb-3">Sports &amp; Recreation</p>
          <h2
            id="athletics-highlights-heading"
            className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            Stay Active, Grow Stronger
          </h2>
          <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
            Stay active, build teamwork, and enjoy recreational activities as part of a balanced student
            experience at Pioneer International Campus.
          </p>
          <div className="mt-6 flex w-full items-center gap-3 rounded-2xl bg-success px-5 py-4 text-success-foreground">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-success-foreground/15">
              <Activity aria-hidden="true" className="size-4" />
            </span>
            <p className="m-0 text-sm font-semibold leading-snug">
              25 Varsity Sports &amp; recreational clubs open to all students across Pioneer.
            </p>
          </div>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
          {highlights.map(({ title, description, Icon, tone }) => {
            const styles = toneStyles[tone];
            return (
              <li key={title} className="mv-reveal">
                <Card className={`h-full gap-0 border py-0 text-card-foreground ${styles.card}`}>
                  <CardContent className="flex h-full flex-col gap-3 p-5">
                    <span className={`inline-flex size-9 items-center justify-center rounded-lg ${styles.icon}`}>
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{title}</h3>
                    <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                    <span className={`mt-auto h-1 w-10 rounded-full ${styles.bar}`} aria-hidden="true" />
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default function AthleticsPage() {
  return (
    <main id="main-content">
      <AthleticsHero />
      <AthleticsHighlights />
    </main>
  );
}