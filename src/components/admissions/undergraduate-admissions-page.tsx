import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  Landmark,
  MapPin,
  Target,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const highlights = [
  { title: "Strong Foundations", description: "Build practical knowledge and confidence for your academic and professional journey.", Icon: BookOpen },
  { title: "Clear Pathways", description: "Explore foundation, diploma, HND, and undergraduate routes designed for progression.", Icon: Compass },
  { title: "Career-Focused Learning", description: "Develop skills that support your goals and prepare you for future opportunities.", Icon: Target },
  { title: "Supportive Guidance", description: "Get the direction you need from enquiry to enrolment.", Icon: GraduationCap },
];

// Progression named in the page text: "foundation, diploma, HND, and undergraduate"
const pathway = ["Foundation", "Diploma", "HND", "Degree"];

// Pages that already exist in the Admissions section
const related: Array<{ title: string; description: string; href: string; Icon: LucideIcon }> = [
  { title: "Graduate", description: "Master’s, PGD & Doctorate Programmes", href: "/admissions/graduate-admissions", Icon: Landmark },
  { title: "International Students", description: "International Study Opportunities", href: "/admissions/international-students", Icon: Users },
  { title: "Financial Aid", description: "Flexible Fees & Support Options", href: "/admissions/financial-aid-scholarships", Icon: Wallet },
  { title: "Tuition & Costs", description: "Understand Your Study Investment", href: "/admissions/tuition-costs", Icon: GraduationCap },
];

const CHIP = ["bg-primary/10 text-primary", "bg-success/10 text-success"];

export default function UndergraduateAdmissionsPage() {
  return (
    <main>
      {/* Hero */}
      <section
        className="bg-gradient-to-br from-secondary via-muted to-background px-4 py-10 sm:px-8 sm:py-14"
        aria-labelledby="undergraduate-heading"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="home-kicker m-0 mb-4 inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Admissions
            </p>
            <h1
              id="undergraduate-heading"
              className="m-0 font-serif text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
            >
              Undergraduate
              <br className="hidden sm:block" /> Admissions
            </h1>
            <p className="mb-0 mt-5 max-w-md text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
              Begin your higher education journey with programmes designed to build knowledge, confidence, and a strong foundation for your future.
            </p>

            {/* Pathway steps */}
            <ol className="m-0 mt-6 flex list-none flex-wrap items-center gap-2 p-0" aria-label="Programme pathway">
              {pathway.map((step, i) => {
                const last = i === pathway.length - 1;
                return (
                  <li key={step} className="flex items-center gap-2">
                    <span
                      className={cn(
                        "rounded-md border px-2.5 py-1 text-xs font-semibold",
                        last
                          ? "border-success/40 bg-success/15 text-success"
                          : "border-primary/25 bg-primary/10 text-primary"
                      )}
                    >
                      {step}
                    </span>
                    {!last && <ArrowRight aria-hidden="true" className="size-3.5 text-pioneer-text" />}
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-pioneer-border shadow-md">
            <Image
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80"
              alt="Students walking together through a bright campus building"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Pathways + cards */}
      <section
        className="border-t border-pioneer-border bg-muted px-4 py-12 sm:px-8 sm:py-16"
        aria-labelledby="undergraduate-start-heading"
      >
        <div className="mx-auto max-w-6xl">
          <Badge variant="secondary" className="bg-success/15 text-success">
            Diploma, HND &amp; Degree Pathways
          </Badge>
          <h2
            id="undergraduate-start-heading"
            className="mb-0 mt-4 font-serif text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            A Strong Start for Your Future
          </h2>
          <p className="mb-0 mt-4 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty">
            Explore foundation, diploma, HND, and undergraduate pathways designed to build practical knowledge and prepare you for further academic progression.
          </p>

          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
            {highlights.map(({ title, description, Icon }, i) => {
              const right = i % 2 === 1; // right column = green, left column = blue
              return (
                <li key={title}>
                  <Card className="h-full gap-0 rounded-2xl border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
                    <CardContent className="flex h-full flex-col gap-4 p-6">
                      <div className="flex items-start justify-between">
                        <span
                          className={cn(
                            "inline-flex size-10 items-center justify-center rounded-lg",
                            CHIP[right ? 1 : 0]
                          )}
                        >
                          <Icon aria-hidden="true" className="size-5" />
                        </span>
                        <span
                          className={cn("mt-2 h-1 w-5 rounded-full", right ? "bg-success" : "bg-primary")}
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{title}</h3>
                        <p className="m-0 mt-1.5 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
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
      <section className="bg-background px-4 py-12 sm:px-8 sm:py-16" aria-labelledby="undergraduate-related-heading">
        <div className="mx-auto max-w-6xl">
          <h2
            id="undergraduate-related-heading"
            className="m-0 font-serif text-2xl font-bold text-pioneer-heading sm:text-3xl"
          >
            Plan Your Next Step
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
      <section className="bg-pioneer-to px-4 py-12 text-pioneer-foreground sm:px-8 sm:py-14" aria-labelledby="undergraduate-cta-heading">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 id="undergraduate-cta-heading" className="m-0 font-serif text-3xl font-bold text-white text-balance">
              Experience Pioneer in Kandy
            </h2>
            <p className="mb-0 mt-2 max-w-xl text-white/85 text-pretty">
              Visit Pioneer International Campus, explore our learning environment, and meet our team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/admissions/visit-campus"
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "no-underline")}
            >
              <MapPin aria-hidden="true" />
              Visit Campus
            </Link>
            <Link
              href="/admissions/tuition-costs"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/40 bg-transparent text-white no-underline hover:bg-white/10 hover:text-white"
              )}
            >
              Tuition &amp; Costs
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}