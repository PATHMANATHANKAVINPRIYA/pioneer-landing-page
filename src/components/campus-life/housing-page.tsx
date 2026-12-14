import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Dumbbell,
  HeartPulse,
  Home,
  ShieldCheck,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const livingHighlights = [
  "Comfortable student accommodation options",
  "Supportive and connected living environment",
  "Safe and student-friendly surroundings",
  "Convenient spaces for study and relaxation",
];

const atAGlance: Array<{
  label: string;
  value: string;
  Icon: LucideIcon;
  tone: "blue" | "green";
}> = [
  { label: "Accommodation Options", value: "Shared & Private Rooms", Icon: Home, tone: "blue" },
  { label: "Room Facilities", value: "Study & Living Spaces", Icon: BookOpen, tone: "green" },
  { label: "Student Support", value: "Guidance & Assistance", Icon: Users, tone: "green" },
  { label: "Campus Living", value: "Safe & Comfortable Environment", Icon: ShieldCheck, tone: "blue" },
];

const moreCampusLife: Array<{
  title: string;
  description: string;
  href: string;
  Icon: LucideIcon;
}> = [
  {
    title: "Dining Services",
    description: "Convenient dining and refreshment options for everyday campus life.",
    href: "/campus-life/dining-services",
    Icon: UtensilsCrossed,
  },
  {
    title: "Athletics",
    description: "Build teamwork and stay active through sport and recreation.",
    href: "/campus-life/athletics",
    Icon: Dumbbell,
  },
  {
    title: "Health & Wellness",
    description: "Accessible support that helps you stay healthy and balanced.",
    href: "/campus-life/health-wellness",
    Icon: HeartPulse,
  },
  {
    title: "Student Organizations",
    description: "Connect with fellow students and join campus activities.",
    href: "/campus-life/student-organizations",
    Icon: Users,
  },
];

const iconTone = {
  blue: "bg-primary/10 text-pioneer-brand group-hover:bg-primary group-hover:text-primary-foreground",
  green: "bg-success/15 text-green-text group-hover:bg-success group-hover:text-success-foreground",
} as const;

function HousingHero() {
  return (
    <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16" aria-labelledby="housing-heading">
      <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1fr_1.1fr] lg:gap-12">
        <div className="flex flex-col items-start">
          <Badge variant="secondary" className="home-reveal mb-4 gap-2 bg-background px-3 py-1 text-xs font-semibold text-green-text shadow-sm">
            <span className="relative flex size-1.5" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-1.5 rounded-full bg-success" />
            </span>
            Campus Life
          </Badge>
          <h1
            id="housing-heading"
            className="home-reveal home-reveal-delay-1 m-0 text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-5xl lg:text-6xl"
          >
            Housing &amp; Residence
          </h1>
          <p className="home-reveal home-reveal-delay-2 mb-0 mt-5 max-w-md text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            Feel at home with comfortable living spaces that make campus life more connected, convenient, and
            memorable.
          </p>
          <div className="home-reveal home-reveal-delay-2 mt-6 flex items-center gap-2" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-primary" />
            <span className="h-1 w-10 rounded-full bg-success" />
          </div>
          <div className="home-reveal home-reveal-delay-2 mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground no-underline transition-colors hover:bg-primary/90"
            >
              Ask about accommodation
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </div>
        <div className="home-reveal home-reveal-delay-2 group relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-lg">
          <Image
            src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1600&q=80"
            alt="Students studying and relaxing together in a bright shared living space with large windows"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
      </div>
    </section>
  );
}

function LivingOnCampus() {
  return (
    <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="living-on-campus-heading">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_1.1fr] lg:gap-12">
        <div>
          <p className="home-kicker m-0 mb-3">Student Living &amp; Accommodation</p>
          <h2
            id="living-on-campus-heading"
            className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            Living on Campus
          </h2>
          <p className="mb-0 mt-4 max-w-xl text-base leading-relaxed text-pioneer-text text-pretty">
            Enjoy a comfortable and supportive student environment designed to help you connect, study, and make
            the most of your campus experience.
          </p>
          <ul className="m-0 mt-6 flex list-none flex-col gap-3 p-0">
            {livingHighlights.map((item) => (
              <li
                key={item}
                className="mv-reveal group flex items-center gap-3 rounded-full bg-muted px-4 py-3 text-sm leading-snug text-pioneer-text transition-all duration-300 hover:translate-x-1 hover:bg-primary/10 motion-reduce:transition-none motion-reduce:hover:translate-x-0"
              >
                <CheckCircle2 aria-hidden="true" className="size-4 shrink-0 text-green-text" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between gap-4 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">
            <span>Housing at a Glance</span>
            <span className="h-0.5 w-6 rounded-full bg-success" aria-hidden="true" />
          </div>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {atAGlance.map(({ label, value, Icon, tone }) => (
              <li key={label} className="mv-reveal">
                <Card className="group gap-0 border-pioneer-border py-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <CardContent className="flex flex-col gap-3 p-5">
                    <span
                      className={`inline-flex size-9 items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${iconTone[tone]}`}
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <p className="m-0 text-[0.7rem] font-semibold uppercase tracking-wide text-pioneer-text">{label}</p>
                    <p className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{value}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function MoreCampusLife() {
  return (
    <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="more-campus-life-heading">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col items-start gap-3">
          <Badge variant="secondary" className="bg-success/15 text-green-text">
            More on Campus Life
          </Badge>
          <h2
            id="more-campus-life-heading"
            className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            Explore More at Pioneer
          </h2>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {moreCampusLife.map(({ title, description, href, Icon }) => (
            <li key={title} className="mv-reveal">
              <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <Link
                  href={href}
                  className="group flex h-full flex-col gap-3 rounded-2xl bg-card p-5 text-card-foreground no-underline transition-colors duration-300 hover:bg-primary hover:text-primary-foreground motion-reduce:transition-none"
                >
                  <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary/10 text-pioneer-brand transition-colors group-hover:bg-primary-foreground/15 group-hover:text-primary-foreground">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading transition-colors group-hover:text-primary-foreground">
                    {title}
                  </h3>
                  <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty transition-colors group-hover:text-primary-foreground/90">
                    {description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-pioneer-brand transition-colors group-hover:text-primary-foreground">
                    Explore
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </span>
                </Link>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function HousingCta() {
  return (
    <section className="bg-brand-surface px-4 py-12 text-primary-foreground sm:px-8 sm:py-16" aria-labelledby="housing-cta-heading">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 id="housing-cta-heading" className="m-0 text-2xl font-bold leading-tight text-balance sm:text-3xl">
            Questions about student living?
          </h2>
          <p className="mb-0 mt-3 text-base leading-relaxed text-primary-foreground/90">
            Talk with our team about accommodation options and how Pioneer can support your campus experience.
          </p>
        </div>
        <Link href="/#contact" className="home-primary-link group">
          Contact us
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </Link>
      </div>
    </section>
  );
}

export default function HousingResidencePage() {
  return (
    <main id="main-content">
      <HousingHero />
      <LivingOnCampus />
      <MoreCampusLife />
      <HousingCta />
    </main>
  );
}