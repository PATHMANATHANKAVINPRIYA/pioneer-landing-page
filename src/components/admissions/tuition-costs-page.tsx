import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeDollarSign,
  CalendarClock,
  GraduationCap,
  Landmark,
  MapPin,
  ReceiptText,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const highlights = [
  { title: "Transparent Fees", description: "Get clear information about programme fees so you can plan with confidence.", tag: "Programme Fees", Icon: ReceiptText },
  { title: "Flexible Options", description: "Explore payment options designed to support your educational goals.", tag: "Payment Plans", Icon: Wallet },
  { title: "Plan Your Investment", description: "Understand the costs involved in your studies and make informed decisions.", tag: "Study Budget", Icon: BadgeDollarSign },
  { title: "Programme Duration & Costs", description: "Review key details like duration and related costs before you apply.", tag: "Duration Guide", Icon: CalendarClock },
];

const heroPills: Array<{ label: string; Icon: LucideIcon }> = [
  { label: "Clear Fee Structure", Icon: ReceiptText },
  { label: "Flexible Payment Plans", Icon: Wallet },
];

// Pages that already exist in the Admissions section
const related: Array<{ title: string; description: string; href: string; Icon: LucideIcon }> = [
  { title: "Financial Aid", description: "Flexible Fees & Support Options", href: "/admissions/financial-aid-scholarships", Icon: Wallet },
  { title: "Undergraduate", description: "Diploma, HND & Degree Pathways", href: "/admissions/undergraduate-admissions", Icon: GraduationCap },
  { title: "Graduate", description: "Master’s, PGD & Doctorate Programmes", href: "/admissions/graduate-admissions", Icon: Landmark },
  { title: "International Students", description: "International Study Opportunities", href: "/admissions/international-students", Icon: Users },
];

const CHIP = ["bg-primary/10 text-primary", "bg-success/10 text-success"];
const TAG = ["bg-primary/10 text-primary", "bg-success/15 text-success"];

export default function TuitionCostsPage() {
  return (
    <main>
      {/* Hero */}
      <section
        className="bg-gradient-to-br from-secondary via-muted to-background px-4 py-10 sm:px-8 sm:py-14"
        aria-labelledby="tuition-heading"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <div>
            <p className="home-kicker m-0 mb-4 inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Admissions
            </p>
            <h1
              id="tuition-heading"
              className="m-0 font-serif text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
            >
              Tuition &amp; Costs
            </h1>
            <p className="mb-0 mt-5 max-w-md text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
              Plan your education with transparent fees and flexible options built around your goals.
            </p>

            <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
              {heroPills.map(({ label, Icon }, i) => (
                <li key={label}>
                  <span className="flex items-center gap-3 rounded-xl border border-pioneer-border bg-card px-4 py-3 text-sm font-medium text-pioneer-heading shadow-sm">
                    <span className={cn("inline-flex size-8 shrink-0 items-center justify-center rounded-lg", CHIP[i % 2])}>
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-pioneer-border shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=80"
                alt="Students studying together in a bright, open campus space"
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex items-center justify-between gap-4 rounded-2xl bg-primary px-6 py-5 text-primary-foreground shadow-md">
              <div>
                <p className="m-0 text-xs font-medium text-white/80">Understand Your Study Investment</p>
                <p className="m-0 mt-1 text-lg font-semibold leading-snug text-white text-balance">
                  Clear programme fees, duration &amp; payment choices
                </p>
              </div>
              <span className="h-8 w-1.5 shrink-0 rounded-full bg-success" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* Plan with confidence */}
      <section
        className="border-t border-pioneer-border bg-muted px-4 py-12 sm:px-8 sm:py-16"
        aria-labelledby="tuition-plan-heading"
      >
        <div className="mx-auto max-w-6xl">
          <Badge variant="secondary" className="bg-success/15 text-success">
            Understand Your Study Investment
          </Badge>
          <h2
            id="tuition-plan-heading"
            className="mb-0 mt-4 font-serif text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            Plan With Confidence
          </h2>
          <p className="mb-0 mt-4 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty">
            Get clear information about programme fees, payment options, duration, and other costs to help you plan your studies with confidence.
          </p>

          <ul className="m-0 mt-8 flex list-none flex-col gap-4 p-0">
            {highlights.map(({ title, description, tag, Icon }, i) => (
              <li key={title}>
                <Card className="gap-0 rounded-2xl border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
                  <CardContent className="grid items-center gap-3 p-5 md:grid-cols-[15rem_1fr_auto] md:gap-6">
                    <div className="flex items-center gap-3">
                      <span className={cn("inline-flex size-10 shrink-0 items-center justify-center rounded-lg", CHIP[i % 2])}>
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading">{title}</h3>
                    </div>
                    <p className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>
                    <Badge variant="secondary" className={cn("w-fit rounded-full px-3", TAG[i % 2])}>
                      {tag}
                    </Badge>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Extra: related admissions pages */}
      <section className="bg-background px-4 py-12 sm:px-8 sm:py-16" aria-labelledby="tuition-related-heading">
        <div className="mx-auto max-w-6xl">
          <h2
            id="tuition-related-heading"
            className="m-0 font-serif text-2xl font-bold text-pioneer-heading sm:text-3xl"
          >
            Explore More Admissions Pages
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
      <section className="bg-pioneer-to px-4 py-12 text-pioneer-foreground sm:px-8 sm:py-14" aria-labelledby="tuition-cta-heading">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 id="tuition-cta-heading" className="m-0 font-serif text-3xl font-bold text-white text-balance">
              Have questions about fees?
            </h2>
            <p className="mb-0 mt-2 max-w-xl text-white/85 text-pretty">
              Visit Pioneer International Campus, meet our team, and discover the opportunities available to you.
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