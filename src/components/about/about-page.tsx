import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Building2,
  Eye,
  Flag,
  GraduationCap,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const stats: Array<{ value: string; label: string }> = [
  { value: "8+", label: "Years of Educational Excellence" },
  { value: "1,000+", label: "Students & Alumni" },
  { value: "30+", label: "Academic Programmes" },
  { value: "15+", label: "Key Study Areas" },
  { value: "50+", label: "Faculty Members" },
  { value: "3", label: "Campus Centers" },
];

const values: Array<{ title: string; description: string; Icon: LucideIcon }> = [
  {
    title: "Excellence",
    description:
      "At Pioneer, we connect academic knowledge with practical skills to prepare confident professionals for career growth and leadership.",
    Icon: Star,
  },
  {
    title: "Innovation",
    description:
      "We encourage fresh thinking and practical problem-solving, helping learners respond to changing industries and discover new opportunities.",
    Icon: Lightbulb,
  },
  {
    title: "Inclusion",
    description:
      "We welcome learners from diverse backgrounds, creating opportunities for students and working professionals to pursue their educational ambitions.",
    Icon: Users,
  },
  {
    title: "Integrity",
    description:
      "We place honesty, fairness, and accountability at the heart of our teaching, partnerships, and support for every learner.",
    Icon: ShieldCheck,
  },
];

const discover: Array<{
  title: string;
  description: string;
  href: string;
  Icon: LucideIcon;
}> = [
  {
    title: "Our Story",
    description: "Discover Pioneer's journey and commitment to education.",
    href: "/about/history-and-heritage",
    Icon: BookOpen,
  },
  {
    title: "Our Branches",
    description: "Visit our main campus in Kandy or our new Hatton branch.",
    href: "/contact#branches",
    Icon: Users,
  },
  {
    title: "Our Vision",
    description: "See the future we are working toward for education and national development.",
    href: "/about/vision",
    Icon: Eye,
  },
  {
    title: "Mission & Values",
    description: "Explore the purposes and principles behind everything we do.",
    href: "/about/mission-and-values",
    Icon: Flag,
  },
  {
    title: "Explore Our Campus",
    description: "Discover our learning spaces, facilities, and campus life.",
    href: "/about/virtual-campus-tour",
    Icon: Building2,
  },
  {
    title: "Academic Partnerships",
    description: "Explore our university and awarding body partnerships.",
    href: "/about/rankings-and-accreditations",
    Icon: Handshake,
  },
  {
    title: "Pioneer at a Glance",
    description: "Get to know our students, programmes, and campus network.",
    href: "/about#glance",
    Icon: GraduationCap,
  },
];

function AboutHero() {
  return (
    <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16" aria-labelledby="about-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col items-start">
          <p className="home-kicker home-reveal m-0 mb-4">About Pioneer</p>
          <h1
            id="about-heading"
            className="home-reveal home-reveal-delay-1 m-0 text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
          >
            Shaping Minds, Transforming Futures
          </h1>
          <p className="home-reveal home-reveal-delay-2 mb-0 mt-5 max-w-xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            Pioneer International Campus is a premier higher education provider in Sri Lanka, delivering
            internationally recognised diplomas, HNDs, and degree pathways focused on industry excellence.
          </p>
          <div className="mt-6 flex items-center gap-2" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-primary" />
            <span className="h-1 w-10 rounded-full bg-success" />
          </div>
        </div>
        <div className="home-reveal home-reveal-delay-2 relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:aspect-[16/10]">
          <Image
            src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=80"
            alt="Students and staff walking together through a bright, modern Pioneer campus building"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section id="glance" className="bg-muted px-4 pb-12 sm:px-8 sm:pb-20" aria-label="Pioneer at a glance">
      <ul className="m-0 mx-auto grid max-w-7xl list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 lg:grid-cols-6">
        {stats.map(({ value, label }) => (
          <li key={label} className="mv-reveal">
            <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="flex flex-col gap-1 p-4">
                <p className="m-0 text-2xl font-bold leading-tight text-pioneer-brand">{value}</p>
                <p className="m-0 text-xs font-medium leading-snug text-pioneer-text">{label}</p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}

function MissionSection() {
  return (
    <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="mission-heading">
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-4 rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary-foreground/15">
              <Flag aria-hidden="true" className="size-4" />
            </span>
            <h2 id="mission-heading" className="m-0 text-2xl font-bold leading-tight">
              Our Mission
            </h2>
          </div>
          <p className="m-0 text-sm font-medium leading-relaxed text-pretty">
            Pioneer International Campus is dedicated to advancing professional skills, fostering
            industry-driven excellence, and equipping students with internationally recognised
            qualifications in Sri Lanka.
          </p>
          <p className="m-0 text-sm leading-relaxed text-primary-foreground/90 text-pretty">
            We are committed to creating an inclusive academic environment where practical skills enrich
            learning, global partnerships drive progress, and career success is paramount.
          </p>
          <Link
            href="/about/mission-and-values"
            className="group mt-auto inline-flex w-fit items-center gap-2 rounded-lg bg-background px-4 py-2 text-xs font-semibold text-pioneer-brand transition-colors hover:bg-muted"
          >
            Read Full Mission Statement
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </Link>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
          {values.map(({ title, description, Icon }) => (
            <li key={title} className="mv-reveal">
              <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm">
                <CardContent className="flex h-full flex-col gap-3 p-5">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary/10 text-pioneer-brand">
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
  );
}

function DiscoverSection() {
  return (
    <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="discover-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col items-start gap-3 sm:mb-10">
          <p className="m-0 inline-flex items-center rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-green-text">
            Explore Pioneer
          </p>
          <h2
            id="discover-heading"
            className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            Discover More
          </h2>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {discover.map(({ title, description, href, Icon }) => (
            <li key={title} className="mv-reveal">
              <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
                <Link href={href} className="group flex h-full flex-col no-underline">
                  <CardContent className="flex h-full flex-col gap-3 p-5">
                    <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary/10 text-pioneer-brand">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{title}</h3>
                    <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-pioneer-brand">
                      Explore
                      <ArrowRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                      />
                    </span>
                  </CardContent>
                </Link>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main id="main-content">
      <AboutHero />
      <StatsSection />
      <MissionSection />
      <DiscoverSection />
    </main>
  );
}