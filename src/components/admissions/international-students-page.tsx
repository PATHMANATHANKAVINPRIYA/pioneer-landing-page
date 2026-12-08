import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Globe,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Landmark,
  MapPin,
  Plane,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// "variant" controls the look; "span" sets the width in the 3-column grid
const highlights: Array<{
  title: string;
  description: string;
  Icon: LucideIcon;
  variant: "blue" | "white" | "green";
  span: string;
}> = [
  { title: "Global Opportunities", description: "Discover internationally aligned qualifications and academic pathways with a global focus.", Icon: Globe2, variant: "blue", span: "lg:col-span-2" },
  { title: "Welcoming Community", description: "Join a diverse learning community and feel supported throughout your journey.", Icon: HeartHandshake, variant: "white", span: "lg:col-span-1" },
  { title: "Academic Progression", description: "Access programmes designed to support your education and future goals.", Icon: GraduationCap, variant: "white", span: "lg:col-span-1" },
  { title: "A New Experience", description: "Experience new academic and cultural opportunities at Pioneer in Kandy.", Icon: Plane, variant: "green", span: "lg:col-span-2" },
];

const STYLE = {
  blue: {
    card: "border-primary bg-primary text-primary-foreground",
    chip: "bg-white text-primary",
    title: "text-white",
    text: "text-white/90",
    bar: "bg-success",
  },
  white: {
    card: "border-pioneer-border bg-card",
    chip: "bg-primary/10 text-primary",
    title: "text-pioneer-heading",
    text: "text-pioneer-text",
    bar: "bg-primary",
  },
  green: {
    card: "border-success/30 bg-success/10",
    chip: "bg-white text-success",
    title: "text-pioneer-heading",
    text: "text-pioneer-text",
    bar: "bg-primary",
  },
};

// Pages that already exist in the Admissions section
const related: Array<{ title: string; description: string; href: string; Icon: LucideIcon }> = [
  { title: "Financial Aid", description: "Flexible Fees & Support Options", href: "/admissions/financial-aid-scholarships", Icon: Wallet },
  { title: "Tuition & Costs", description: "Understand Your Study Investment", href: "/admissions/tuition-costs", Icon: Landmark },
  { title: "Undergraduate", description: "Diploma, HND & Degree Pathways", href: "/admissions/undergraduate-admissions", Icon: GraduationCap },
  { title: "Graduate", description: "Master’s, PGD & Doctorate Programmes", href: "/admissions/graduate-admissions", Icon: Landmark },
];

const CHIP = ["bg-primary/10 text-primary", "bg-success/10 text-success"];

export default function InternationalStudentsPage() {
  return (
    <main>
      {/* Hero: text left, two photos right */}
      <section
        className="bg-gradient-to-br from-secondary via-muted to-background px-4 py-10 sm:px-8 sm:py-14"
        aria-labelledby="international-heading"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <div>
            <p className="home-kicker m-0 mb-4 inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Admissions
            </p>
            <h1
              id="international-heading"
              className="m-0 font-serif text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
            >
              International Students
            </h1>
            <p className="mb-0 mt-5 max-w-md text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
              Join a diverse learning community and experience a world of new academic and cultural opportunities.
            </p>

            <ul className="m-0 mt-6 flex list-none flex-wrap gap-2 p-0">
              <li>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-pioneer-border bg-card px-3 py-1.5 text-xs font-medium text-pioneer-heading shadow-sm">
                  <MapPin aria-hidden="true" className="size-3.5 text-primary" />
                  Kandy, Sri Lanka
                </span>
              </li>
              <li>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-pioneer-border bg-card px-3 py-1.5 text-xs font-medium text-pioneer-heading shadow-sm">
                  <Globe aria-hidden="true" className="size-3.5 text-success" />
                  50+ Countries Represented
                </span>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-[1.15fr_1fr] gap-3">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-pioneer-border shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=80"
                alt="International students studying together in an open campus space"
                fill
                priority
                sizes="(min-width: 1024px) 300px, 55vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-pioneer-border shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1600&q=80"
                alt="A classroom discussion with a whiteboard and sticky notes"
                fill
                priority
                sizes="(min-width: 1024px) 260px, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Intro card + bento grid */}
      <section
        className="border-t border-pioneer-border bg-muted px-4 py-12 sm:px-8 sm:py-16"
        aria-labelledby="international-global-heading"
      >
        <div className="mx-auto max-w-6xl">
          <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
            <CardContent className="p-6 sm:p-8">
              <Badge variant="secondary" className="bg-success/15 text-success">
                International Study Opportunities
              </Badge>
              <h2
                id="international-global-heading"
                className="mb-0 mt-4 font-serif text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
              >
                Learn With a Global Perspective
              </h2>
              <p className="mb-0 mt-3 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty">
                Discover internationally aligned qualifications and academic pathways designed to support learners seeking globally focused education and progression opportunities.
              </p>
            </CardContent>
          </Card>

          <ul className="m-0 mt-5 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map(({ title, description, Icon, variant, span }) => {
              const s = STYLE[variant];
              return (
                <li key={title} className={cn(span, variant !== "white" && "sm:col-span-2")}>
                  <Card
                    className={cn(
                      "h-full gap-0 py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none",
                      s.card
                    )}
                  >
                    <CardContent className="flex h-full flex-col gap-4 p-6">
                      <div className="flex items-start justify-between">
                        <span className={cn("inline-flex size-10 items-center justify-center rounded-lg shadow-sm", s.chip)}>
                          <Icon aria-hidden="true" className="size-5" />
                        </span>
                        <span className={cn("mt-2 h-1 w-8 rounded-full", s.bar)} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className={cn("m-0 text-base font-semibold leading-snug", s.title)}>{title}</h3>
                        <p className={cn("m-0 mt-1.5 max-w-md text-sm leading-relaxed text-pretty", s.text)}>
                          {description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Extra: related admissions pages */}
      <section className="bg-background px-4 py-12 sm:px-8 sm:py-16" aria-labelledby="international-related-heading">
        <div className="mx-auto max-w-6xl">
          <h2
            id="international-related-heading"
            className="m-0 font-serif text-2xl font-bold text-pioneer-heading sm:text-3xl"
          >
            Plan Your Studies
          </h2>
          <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {related.map(({ title, description, href, Icon }, i) => (
              <li key={title}>
                <Link
                  href={href}
                  className="group flex h-full flex-col gap-3 rounded-xl border border-pioneer-border bg-card p-4 no-underline shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
                >
                  <span className={cn("inline-flex size-9 items-center justify-center rounded-lg", CHIP[i % 2])}>
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-pioneer-heading">{title}</span>
                    <span className="mt-0.5 block text-xs text-pioneer-text">{description}</span>
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-pioneer-heading">
                    Explore
                    <ArrowRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Extra: call to action */}
      <section className="bg-pioneer-to px-4 py-12 text-pioneer-foreground sm:px-8 sm:py-14" aria-labelledby="international-cta-heading">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 id="international-cta-heading" className="m-0 font-serif text-3xl font-bold text-white text-balance">
              Experience Pioneer in Kandy
            </h2>
            <p className="mb-0 mt-2 max-w-xl text-white/85 text-pretty">
              Visit Pioneer International Campus, explore our learning environment, and meet our team.
            </p>
          </div>
          <Link
            href="/admissions/visit-campus"
            className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "no-underline")}
          >
            <MapPin aria-hidden="true" />
            Visit Campus
          </Link>
        </div>
      </section>
    </main>
  );
}