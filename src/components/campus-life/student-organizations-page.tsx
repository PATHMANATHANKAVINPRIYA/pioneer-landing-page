import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Code2,
  HandHeart,
  Languages,
  Lightbulb,
  Sparkles,
  Trophy,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

type Organization = {
  category: string;
  name: string;
  description: string;
  Icon: LucideIcon;
  tone: "blue" | "green";
};

const organizations: Organization[] = [
  {
    category: "Technology",
    name: "IT & Computing Society",
    description: "A student community focused on technology, computing, digital skills, and innovation.",
    Icon: Code2,
    tone: "blue",
  },
  {
    category: "Business",
    name: "Pioneer Business Leadership Forum",
    description:
      "A platform for students interested in business, entrepreneurship, leadership, and professional development.",
    Icon: Briefcase,
    tone: "green",
  },
  {
    category: "Languages",
    name: "English Language & Oratory Guild",
    description:
      "Build communication, presentation, public speaking, and English language skills through collaborative activities.",
    Icon: Languages,
    tone: "blue",
  },
  {
    category: "Recreation",
    name: "Student Sports & Fitness Club",
    description:
      "Promote an active campus lifestyle through sports, fitness, recreation, and team-based activities.",
    Icon: Trophy,
    tone: "green",
  },
  {
    category: "Community",
    name: "Community Outreach & Service Alliance",
    description:
      "Encourage students to participate in community initiatives, social activities, and meaningful service projects.",
    Icon: HandHeart,
    tone: "blue",
  },
  {
    category: "Professional",
    name: "Young HR & Management Association",
    description:
      "Develop practical knowledge and professional connections in human resources, management, leadership, and workplace skills.",
    Icon: Users,
    tone: "green",
  },
];

const benefits: Array<{ title: string; description: string; Icon: LucideIcon }> = [
  {
    title: "Build Connections",
    description: "Meet new people and become part of a community that shares your interests.",
    Icon: Users,
  },
  {
    title: "Develop Leadership",
    description: "Take part in collaborative opportunities that help you grow your leadership skills.",
    Icon: Sparkles,
  },
  {
    title: "Discover New Interests",
    description: "Explore activities and events that reach beyond the classroom.",
    Icon: Lightbulb,
  },
];

const toneStyles = {
  blue: {
    pill: "bg-primary/10 text-pioneer-brand",
    icon: "bg-primary/10 text-pioneer-brand group-hover:bg-primary group-hover:text-primary-foreground",
    bar: "bg-primary",
  },
  green: {
    pill: "bg-success/15 text-green-text",
    icon: "bg-success/15 text-green-text group-hover:bg-success group-hover:text-success-foreground",
    bar: "bg-success",
  },
} as const;

function OrganizationsHero() {
  return (
    <section
      className="bg-brand-surface px-4 py-10 text-primary-foreground sm:px-8 sm:py-16"
      aria-labelledby="student-orgs-heading"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1fr_1.2fr] lg:gap-12">
        <div className="flex flex-col items-start">
          <p className="home-reveal m-0 mb-4 inline-flex items-center gap-2 rounded-full bg-success px-3 py-1 text-xs font-semibold text-success-foreground">
            <span className="relative flex size-1.5" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success-foreground opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-1.5 rounded-full bg-success-foreground" />
            </span>
            Campus Life
          </p>
          <h1
            id="student-orgs-heading"
            className="home-reveal home-reveal-delay-1 m-0 text-4xl font-bold leading-[1.08] text-balance sm:text-5xl lg:text-6xl"
          >
            Student Organizations
          </h1>
          <p className="home-reveal home-reveal-delay-2 mb-0 mt-5 max-w-md text-base leading-relaxed text-primary-foreground/90 text-pretty sm:text-lg">
            Find your community, discover new interests, and create lasting connections beyond the classroom.
          </p>
          <div className="home-reveal home-reveal-delay-2 mt-6 flex items-center gap-2" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-success" />
            <span className="h-1 w-10 rounded-full bg-primary-foreground" />
          </div>
        </div>
        <div className="home-reveal home-reveal-delay-2 group relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
            alt="Students collaborating around a table with a whiteboard in a student hub"
            fill
            priority
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
      </div>
    </section>
  );
}

function GetInvolved() {
  return (
    <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="get-involved-heading">
      <div className="mx-auto max-w-6xl">
        <p className="home-kicker m-0 mb-3">Clubs, Activities &amp; Community</p>
        <h2
          id="get-involved-heading"
          className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
        >
          Get Involved
        </h2>
        <p className="mb-0 mt-4 max-w-3xl text-base leading-relaxed text-pioneer-text text-pretty">
          Get involved, meet new people, and make the most of your campus experience through student activities,
          communities, events, and collaborative opportunities. Build connections, develop leadership skills, and
          discover interests beyond the classroom.
        </p>

        <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
          {organizations.map(({ category, name, description, Icon, tone }) => {
            const styles = toneStyles[tone];
            return (
              <li key={name} className="mv-reveal">
                <Card className="group h-full gap-0 border-pioneer-border py-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <CardContent className="flex h-full flex-col gap-3 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <Badge variant="secondary" className={styles.pill}>
                        {category}
                      </Badge>
                      <span
                        className={`inline-flex size-9 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0 ${styles.icon}`}
                      >
                        <Icon aria-hidden="true" className="size-4" />
                      </span>
                    </div>
                    <h3 className="m-0 text-lg font-semibold leading-snug text-pioneer-heading">{name}</h3>
                    <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                    <span
                      className={`mt-auto h-1 w-10 rounded-full transition-all duration-300 group-hover:w-20 motion-reduce:transition-none ${styles.bar}`}
                      aria-hidden="true"
                    />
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

function WhyGetInvolved() {
  return (
    <section className="bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="why-involved-heading">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col items-start gap-3">
          <Badge variant="secondary" className="bg-success/15 text-green-text">
            Beyond the Classroom
          </Badge>
          <h2
            id="why-involved-heading"
            className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            Why Get Involved
          </h2>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
          {benefits.map(({ title, description, Icon }) => (
            <li key={title} className="mv-reveal">
              <Card className="group h-full gap-0 border-pioneer-border py-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <CardContent className="flex h-full items-start gap-4 p-5">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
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

function OrganizationsCta() {
  return (
    <section
      className="bg-brand-surface px-4 py-12 text-primary-foreground sm:px-8 sm:py-16"
      aria-labelledby="student-orgs-cta-heading"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 id="student-orgs-cta-heading" className="m-0 text-2xl font-bold leading-tight text-balance sm:text-3xl">
            Ready to find your community?
          </h2>
          <p className="mb-0 mt-3 text-base leading-relaxed text-primary-foreground/90">
            Talk with our team to learn how you can get involved in student life at Pioneer.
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

export default function StudentOrganizationsPage() {
  return (
    <main>
      <OrganizationsHero />
      <GetInvolved />
      <WhyGetInvolved />
      <OrganizationsCta />
    </main>
  );
}