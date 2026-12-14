import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookHeart,
  Building2,
  CalendarDays,
  Dumbbell,
  HeartPulse,
  Home,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const stats: Array<{ value: string; label: string }> = [
  { value: "300+", label: "Student Organizations" },
  { value: "25", label: "Varsity Sports" },
  { value: "15", label: "Dining Venues" },
  { value: "12", label: "Campus Communities" },
];

const explore: Array<{
  title: string;
  subtitle: string;
  description: string;
  href: string;
  Icon: LucideIcon;
}> = [
  {
    title: "Housing & Residence",
    subtitle: "Student Living & Accommodation",
    description:
      "Explore convenient living options and practical guidance to help students enjoy a comfortable study experience.",
    href: "/campus-life/housing-residence",
    Icon: Home,
  },
  {
    title: "Dining Services",
    subtitle: "Food & Refreshments",
    description:
      "Discover convenient dining and refreshment options that complement everyday campus life.",
    href: "/campus-life/dining-services",
    Icon: UtensilsCrossed,
  },
  {
    title: "Student Organizations",
    subtitle: "Clubs, Activities & Community",
    description:
      "Connect with fellow students, participate in activities, and become part of a vibrant campus community.",
    href: "/campus-life/student-organizations",
    Icon: Users,
  },
  {
    title: "Athletics",
    subtitle: "Sports & Recreation",
    description:
      "Stay active, build teamwork, and enjoy recreational activities as part of a balanced student experience.",
    href: "/campus-life/athletics",
    Icon: Dumbbell,
  },
  {
    title: "Health & Wellness",
    subtitle: "Student Support & Wellbeing",
    description:
      "Access a supportive environment focused on student wellbeing, personal development, and a positive learning experience.",
    href: "/campus-life/health-wellness",
    Icon: HeartPulse,
  },
  {
    title: "Arts & Culture",
    subtitle: "Creativity & Expression",
    description:
      "Explore creative interests, cultural activities, and opportunities to express yourself beyond the classroom.",
    href: "/campus-life/student-organizations",
    Icon: BookHeart,
  },
];

const facilities: Array<{ title: string; description: string; Icon: LucideIcon }> = [
  {
    title: "Recreation Center",
    description:
      "A welcoming space for fitness, sports, recreation, and activities that support a healthy and balanced student lifestyle.",
    Icon: Dumbbell,
  },
  {
    title: "Student Activity & Events Space",
    description:
      "A flexible environment for seminars, workshops, student activities, celebrations, and campus events.",
    Icon: CalendarDays,
  },
  {
    title: "Student Union",
    description:
      "A central gathering space where students can connect, collaborate, relax, and take part in campus activities.",
    Icon: Users,
  },
  {
    title: "International Student Hub",
    description:
      "A supportive space for international engagement, cultural exchange, global learning opportunities, and student connections.",
    Icon: Building2,
  },
];

function Hero() {
  return (
    <section
      className="bg-brand-surface px-4 pb-24 pt-10 text-primary-foreground sm:px-8 sm:pb-32 sm:pt-16"
      aria-labelledby="campus-life-heading"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div className="flex flex-col items-start">
          <p className="home-reveal m-0 mb-5 inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em]">
            <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
            Campus Life
          </p>
          <h1
            id="campus-life-heading"
            className="home-reveal home-reveal-delay-1 m-0 text-4xl font-bold leading-[1.05] text-balance sm:text-6xl"
          >
            Campus Life Overview
          </h1>
          <p className="home-reveal home-reveal-delay-2 mb-0 mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/85 text-pretty sm:text-lg">
            Discover a vibrant campus experience where learning, connections, and memorable moments come together.
          </p>
          <Link
            href="#explore"
            className="home-reveal home-reveal-delay-2 mt-8 inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-pioneer-brand no-underline transition-colors hover:bg-muted"
          >
            Explore campus life
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="home-reveal home-reveal-delay-2 relative aspect-[4/3] w-full overflow-hidden rounded-3xl ring-4 ring-primary-foreground/10">
          <Image
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=80"
            alt="Students sitting together at outdoor tables on the Pioneer campus"
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function StatsBand() {
  return (
    <section className="relative z-10 -mt-14 px-4 sm:-mt-16 sm:px-8" aria-label="Campus life at a glance">
      <ul className="m-0 mx-auto grid max-w-5xl list-none grid-cols-2 gap-px overflow-hidden rounded-2xl border border-pioneer-border bg-pioneer-border p-0 shadow-lg md:grid-cols-4">
        {stats.map(({ value, label }) => (
          <li key={label} className="flex flex-col items-center gap-1 bg-card px-4 py-6 text-center text-card-foreground">
            <p className="m-0 text-3xl font-bold leading-tight text-pioneer-brand sm:text-4xl">{value}</p>
            <p className="m-0 text-xs font-medium uppercase tracking-[0.1em] text-pioneer-text">{label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function WhereLearningMeetsLiving() {
  return (
    <section className="bg-background px-4 py-14 sm:px-8 sm:py-24" aria-labelledby="learning-living-heading">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="home-kicker m-0 mb-3">Student Experience</p>
        <h2
          id="learning-living-heading"
          className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-5xl"
        >
          Where Learning Meets Living
        </h2>
        <div className="mt-5 flex items-center gap-2" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-primary" />
          <span className="h-1 w-10 rounded-full bg-success" />
        </div>
        <p className="mb-0 mt-6 text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
          At Pioneer International Campus, learning goes beyond lectures and qualifications. Become part of a
          supportive community where you can build meaningful connections, develop practical skills, explore new
          opportunities, and grow with confidence both personally and professionally.
        </p>
      </div>
    </section>
  );
}

function ExploreCampusLife() {
  return (
    <section id="explore" className="bg-muted px-4 py-14 sm:px-8 sm:py-24" aria-labelledby="explore-campus-life-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col items-start gap-3">
            <Badge variant="secondary" className="bg-success/15 text-green-text">
              Explore Campus Life
            </Badge>
            <h2
              id="explore-campus-life-heading"
              className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
            >
              Find Your Place at Pioneer
            </h2>
          </div>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {explore.map(({ title, subtitle, description, href, Icon }, index) => (
            <li key={title} className="mv-reveal">
              <Link
                href={href}
                className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-pioneer-border bg-card p-6 text-card-foreground no-underline transition-colors duration-300 hover:border-transparent hover:bg-primary hover:text-primary-foreground motion-reduce:transition-none"
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-pioneer-brand transition-colors group-hover:bg-primary-foreground/15 group-hover:text-primary-foreground">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="text-3xl font-bold leading-none text-pioneer-border transition-colors group-hover:text-primary-foreground/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <p className="m-0 mb-1 text-xs font-semibold uppercase tracking-wide text-pioneer-brand transition-colors group-hover:text-primary-foreground/80">
                    {subtitle}
                  </p>
                  <h3 className="m-0 text-xl font-semibold leading-snug text-pioneer-heading transition-colors group-hover:text-primary-foreground">
                    {title}
                  </h3>
                </div>
                <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty transition-colors group-hover:text-primary-foreground/90">
                  {description}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-pioneer-brand transition-colors group-hover:text-primary-foreground">
                  Explore
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CampusFacilities() {
  return (
    <section className="bg-background px-4 py-14 sm:px-8 sm:py-24" aria-labelledby="campus-facilities-heading">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="home-kicker m-0 mb-3">On Campus</p>
            <h2
              id="campus-facilities-heading"
              className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
            >
              Campus Facilities
            </h2>
            <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
              Spaces designed to support student life, learning, and community at Pioneer.
            </p>
            <div className="mt-6 flex items-center gap-2" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-primary" />
              <span className="h-1 w-10 rounded-full bg-success" />
            </div>
          </div>

          <ul className="m-0 list-none divide-y divide-pioneer-border border-y border-pioneer-border p-0">
            {facilities.map(({ title, description, Icon }) => (
              <li key={title} className="mv-reveal flex gap-5 py-6">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h3 className="m-0 text-lg font-semibold leading-snug text-pioneer-heading">{title}</h3>
                  <p className="mb-0 mt-1.5 text-sm leading-relaxed text-pioneer-text text-pretty sm:text-base">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function CampusLifePage() {
  return (
    <main id="main-content">
      <Hero />
      <StatsBand />
      <WhereLearningMeetsLiving />
      <ExploreCampusLife />
      <CampusFacilities />
    </main>
  );
}