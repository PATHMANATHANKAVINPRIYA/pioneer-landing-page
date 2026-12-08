import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  GraduationCap,
  Landmark,
  MapPin,
  TrendingUp,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const highlights = [
  { title: "Advanced Programmes", description: "Take the next step with postgraduate diplomas, Master’s programmes, MBA pathways, and doctoral studies.", Icon: GraduationCap },
  { title: "Professional Growth", description: "Strengthen your expertise and move forward with confidence in your career.", Icon: TrendingUp },
  { title: "Industry-Relevant Learning", description: "Gain knowledge and skills that connect with real-world professional demands.", Icon: BriefcaseBusiness },
  { title: "Recognised Achievement", description: "Build qualifications that support your next level of academic and professional success.", Icon: Award },
];

// Taken from the intro sentence: "postgraduate diplomas, Master’s programmes, MBA pathways, and doctoral studies"
const pathways = ["Postgraduate Diplomas", "Master’s Programmes", "MBA Pathways", "Doctoral Studies"];

// Real admissions pages already linked from the Admissions overview
const related: Array<{ title: string; description: string; href: string; Icon: LucideIcon }> = [
  { title: "Undergraduate", description: "Diploma, HND & Degree Pathways", href: "/admissions/undergraduate-admissions", Icon: GraduationCap },
  { title: "International Students", description: "International Study Opportunities", href: "/admissions/international-students", Icon: Users },
  { title: "Financial Aid", description: "Flexible Fees & Support Options", href: "/admissions/financial-aid-scholarships", Icon: Wallet },
  { title: "Tuition & Costs", description: "Understand Your Study Investment", href: "/admissions/tuition-costs", Icon: Landmark },
];

const CHIP = ["bg-primary/10 text-primary", "bg-success/10 text-success"];

export default function GraduateAdmissionsPage() {
  return (
    <main>
      {/* Hero + overview (gradient background, centered) */}
      <section
        className="bg-gradient-to-b from-secondary via-muted to-background px-4 pb-12 pt-10 sm:px-8 sm:pb-20 sm:pt-14"
        aria-labelledby="graduate-heading"
      >
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="home-kicker m-0 mb-4 inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Admissions
            </p>
            <h1
              id="graduate-heading"
              className="m-0 font-serif text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
            >
              Graduate Admissions
            </h1>
            <p className="mx-auto mb-0 mt-5 max-w-xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
              Take your academic journey further with advanced programmes built for your next level of achievement.
            </p>
          </div>

          <div className="relative mt-8 aspect-[16/8] overflow-hidden rounded-3xl border border-pioneer-border shadow-md sm:aspect-[2.6/1]">
            <Image
              src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1600&q=80"
              alt="Postgraduate students and faculty collaborating around a table"
              fill
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Overlapping overview card */}
          <Card className="relative z-10 -mt-10 gap-0 border-pioneer-border py-0 shadow-lg sm:-mt-14">
            <CardContent className="flex items-start justify-between gap-6 p-6 sm:p-8">
              <div>
                <Badge variant="secondary" className="bg-success/15 text-success">
                  Master’s, PGD &amp; Doctorate Programmes
                </Badge>
                <h2 className="mb-0 mt-4 font-serif text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
                  Advance Your Ambition
                </h2>
                <p className="mb-0 mt-3 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty">
                  Advance your academic and professional journey through postgraduate diplomas, Master’s programmes, MBA pathways, and doctoral studies.
                </p>

                <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0" aria-label="Programme pathways">
                  {pathways.map((p, i) => (
                    <li key={p}>
                      <Badge
                        variant="secondary"
                        className={i % 2 === 0 ? "bg-primary/10 text-primary" : "bg-success/15 text-success"}
                      >
                        {p}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hidden shrink-0 gap-1.5 sm:flex" aria-hidden="true">
                <span className="h-14 w-1.5 rounded-full bg-primary" />
                <span className="h-14 w-1.5 rounded-full bg-success" />
              </div>
            </CardContent>
          </Card>

          {/* Highlights 2x2 */}
          <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
            {highlights.map(({ title, description, Icon }, i) => (
              <li key={title}>
                <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
                  <CardContent className="flex items-start gap-4 p-5">
                    <span
                      className={cn(
                        "inline-flex size-10 shrink-0 items-center justify-center rounded-lg",
                        CHIP[i % 2]
                      )}
                    >
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <div>
                      <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{title}</h3>
                      <p className="m-0 mt-1 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                    </div>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Extra: related admissions pages */}
      <section className="border-t border-pioneer-border bg-background px-4 py-12 sm:px-8 sm:py-16" aria-labelledby="graduate-related-heading">
        <div className="mx-auto max-w-5xl">
          <h2
            id="graduate-related-heading"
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
      <section className="bg-pioneer-to px-4 py-12 text-pioneer-foreground sm:px-8 sm:py-14" aria-labelledby="graduate-cta-heading">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 id="graduate-cta-heading" className="m-0 font-serif text-3xl font-bold text-white text-balance">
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
              href="/admissions/financial-aid-scholarships"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/40 bg-transparent text-white no-underline hover:bg-white/10 hover:text-white"
              )}
            >
              Financial Aid
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}