import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Compass,
  GraduationCap,
  Landmark,
  MapPin,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// Replace with your real booking link (form, email or phone page) when you have one.
const BOOKING_HREF = "#plan-your-visit";

const highlights = [
  { id: "explore-the-campus", title: "Explore the Campus", description: "See the learning spaces and environment where your journey can begin.", Icon: Compass },
  { id: "meet-the-team", title: "Meet the Team", description: "Connect with our team and get answers to your questions in person.", Icon: Users },
  { id: "discover-opportunities", title: "Discover Opportunities", description: "Learn more about programmes, pathways, and student life at Pioneer.", Icon: MapPin },
  { id: "plan-your-visit", title: "Plan Your Visit", description: "Find a time to step inside Pioneer and experience the campus for yourself.", Icon: CalendarDays },
];

// Pages that already exist in the Admissions section
const related: Array<{ title: string; description: string; href: string; Icon: LucideIcon }> = [
  { title: "Undergraduate", description: "Diploma, HND & Degree Pathways", href: "/admissions/undergraduate-admissions", Icon: GraduationCap },
  { title: "Graduate", description: "Master’s, PGD & Doctorate Programmes", href: "/admissions/graduate-admissions", Icon: Landmark },
  { title: "International Students", description: "International Study Opportunities", href: "/admissions/international-students", Icon: Users },
  { title: "Tuition & Costs", description: "Understand Your Study Investment", href: "/admissions/tuition-costs", Icon: Wallet },
];

const CHIP = ["bg-primary/10 text-primary", "bg-success/10 text-success"];

export default function VisitCampusPage() {
  return (
    <main>
      {/* Hero */}
      <section
        className="bg-gradient-to-br from-secondary via-muted to-background px-4 py-10 sm:px-8 sm:py-14"
        aria-labelledby="visit-campus-heading"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="home-kicker m-0 mb-4 inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Admissions
            </p>
            <h1
              id="visit-campus-heading"
              className="m-0 font-serif text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
            >
              Visit Campus
            </h1>
            <p className="mb-0 mt-5 max-w-md text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
              Step inside Pioneer and experience the place where learning, connection, and opportunity come together.
            </p>
            <p className="m-0 mt-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-pioneer-border bg-card px-3.5 py-1.5 text-xs font-medium text-pioneer-heading shadow-sm">
                <MapPin aria-hidden="true" className="size-3.5 text-success" />
                Kandy Campus · Guided In-Person Visits
              </span>
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-pioneer-border shadow-md">
            <Image
              src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=80"
              alt="Students and a staff member working together at a table by a large window"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* See your future up close */}
      <section
        className="border-t border-pioneer-border bg-muted px-4 py-12 sm:px-8 sm:py-16"
        aria-labelledby="visit-future-heading"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
          <div>
            <Badge variant="secondary" className="bg-success/15 text-success">
              Experience Pioneer in Kandy
            </Badge>
            <h2
              id="visit-future-heading"
              className="mb-0 mt-4 font-serif text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
            >
              See Your Future
              <br className="hidden sm:block" /> Up Close
            </h2>
            <p className="mb-0 mt-4 max-w-sm text-base leading-relaxed text-pioneer-text text-pretty">
              Visit Pioneer International Campus, explore our learning environment, meet our team, and discover the opportunities available to you.
            </p>
            <a
              href={BOOKING_HREF}
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-6 bg-pioneer-to text-white no-underline hover:bg-pioneer-accent"
              )}
            >
              <CalendarDays aria-hidden="true" />
              Book a Campus Visit
            </a>
          </div>

          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
            {highlights.map(({ id, title, description, Icon }, i) => (
              <li key={title} id={id} className="scroll-mt-24">
                <Card className="h-full gap-0 rounded-2xl border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
                  <CardContent className="flex h-full flex-col gap-3 p-5">
                    <span
                      className={cn(
                        "inline-flex size-10 items-center justify-center rounded-lg",
                        CHIP[i % 2]
                      )}
                    >
                      <Icon aria-hidden="true" className="size-5" />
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

      {/* Extra: related admissions pages */}
      <section className="bg-background px-4 py-12 sm:px-8 sm:py-16" aria-labelledby="visit-related-heading">
        <div className="mx-auto max-w-6xl">
          <h2
            id="visit-related-heading"
            className="m-0 font-serif text-2xl font-bold text-pioneer-heading sm:text-3xl"
          >
            Before You Visit
          </h2>
          <p className="mb-0 mt-2 max-w-xl text-sm leading-relaxed text-pioneer-text text-pretty">
            Explore programmes and costs so you can make the most of your time on campus.
          </p>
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

      {/* Extra: closing call to action */}
      <section className="bg-pioneer-to px-4 py-12 text-pioneer-foreground sm:px-8 sm:py-14" aria-labelledby="visit-cta-heading">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 id="visit-cta-heading" className="m-0 font-serif text-3xl font-bold text-white text-balance">
              Ready to step inside Pioneer?
            </h2>
            <p className="mb-0 mt-2 max-w-xl text-white/85 text-pretty">
              Find a time to visit Pioneer International Campus and experience it for yourself.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={BOOKING_HREF}
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "no-underline")}
            >
              <CalendarDays aria-hidden="true" />
              Book a Campus Visit
            </a>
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