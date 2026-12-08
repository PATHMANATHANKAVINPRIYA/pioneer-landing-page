import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  CircleCheckBig,
  FileText,
  GraduationCap,
  Landmark,
  MapPin,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const stats: Array<{ value: string; label: string; percent?: number }> = [
  { value: "18%", label: "Acceptance Rate", percent: 18 },
  { value: "85,000+", label: "Applications Annually" },
  { value: "92%", label: "Receive Financial Aid", percent: 92 },
  { value: "50+", label: "Countries Represented" },
];

const exploreItems: Array<{ title: string; subtitle: string; description: string; href: string; Icon: LucideIcon }> = [
  {
    title: "Undergraduate",
    subtitle: "Diploma, HND & Degree Pathways",
    description:
      "Explore foundation, diploma, HND, and undergraduate pathways designed to build practical knowledge and prepare you for further academic progression.",
    href: "/admissions/undergraduate-admissions",
    Icon: GraduationCap,
  },
  {
    title: "Graduate",
    subtitle: "Master’s, PGD & Doctorate Programmes",
    description:
      "Advance your academic and professional journey through postgraduate diplomas, Master’s programmes, MBA pathways, and doctoral studies.",
    href: "/admissions/graduate-admissions",
    Icon: Landmark,
  },
  {
    title: "International Students",
    subtitle: "International Study Opportunities",
    description:
      "Discover internationally aligned qualifications and academic pathways designed to support learners seeking globally focused education and progression opportunities.",
    href: "/admissions/international-students",
    Icon: Users,
  },
  {
    title: "Financial Aid",
    subtitle: "Flexible Fees & Support Options",
    description:
      "Explore available fee structures, payment options, special offers, and financial support opportunities to help you plan your education.",
    href: "/admissions/financial-aid-scholarships",
    Icon: Wallet,
  },
  {
    title: "Experience Pioneer in Kandy",
    subtitle: "Visit Campus",
    description:
      "Visit Pioneer International Campus, explore our learning environment, meet our team, and discover the opportunities available to you.",
    href: "/admissions/visit-campus",
    Icon: MapPin,
  },
  {
    title: "Tuition & Costs",
    subtitle: "Understand Your Study Investment",
    description:
      "Get clear information about programme fees, payment options, duration, and other costs to help you plan your studies with confidence.",
    href: "/admissions/tuition-costs",
    Icon: FileText,
  },
];

const steps = [
  { title: "Explore Your Programme", description: "Choose a programme that matches your academic and career goals." },
  { title: "Make an Enquiry", description: "Connect with our admissions team for programme details and guidance." },
  { title: "Prepare Your Documents", description: "Get your academic certificates, identification, and other required documents ready." },
  { title: "Submit Your Application", description: "Complete the application process with the required information and supporting documents." },
  { title: "Receive Guidance", description: "Our admissions team will review your application and guide you through the next steps." },
  { title: "Begin Your Journey", description: "Complete your enrolment and get ready to start your studies at Pioneer International Campus." },
];

// start / end (ISO) only place the pill on the timeline; the visible text is unchanged.
const deadlines = [
  { title: "Early Application", deadline: "Application Deadline: November 1, 2026", decision: "Decision by December 15, 2026", start: "2026-11-01", end: "2026-12-15" },
  { title: "Second Application Round", deadline: "Application Deadline: January 1, 2027", decision: "Decision by February 15, 2027", start: "2027-01-01", end: "2027-02-15" },
  { title: "Regular Application", deadline: "Application Deadline: January 15, 2027", decision: "Decision by April 1, 2027", start: "2027-01-15", end: "2027-04-01" },
  { title: "Transfer Students", deadline: "Application Deadline: March 15, 2027", decision: "Decision by May 15, 2027", start: "2027-03-15", end: "2027-05-15" },
];

const requiredMaterials = [
  "Completed Pioneer Campus Admission Form",
  "G.C.E. O/L or A/L Certificates (or equivalent qualification)",
  "National Identity Card (NIC) or Passport Copy",
  "Updated Curriculum Vitae (CV) for Postgraduate/Level 7 Applicants",
  "Work Experience Letters (if applying based on mature entry)",
  "Two Academic / Professional References",
];

const optionalMaterials = [
  "Additional letters of recommendation",
  "Arts portfolio (for arts applicants)",
  "Research abstract or academic paper",
  "Athletic resume (if applicable)",
  "Interview (alumni or virtual)",
];

/* ---------- helpers ---------- */

type Tone = "blue" | "green";
const tone = (i: number): Tone => (i % 2 === 0 ? "blue" : "green");

const CHIP: Record<Tone, string> = { blue: "bg-primary/10 text-primary", green: "bg-success/10 text-success" };
const TEXT: Record<Tone, string> = { blue: "text-primary", green: "text-success" };
const SOLID: Record<Tone, string> = { blue: "bg-primary text-primary-foreground", green: "bg-success text-success-foreground" };
const DOT: Record<Tone, string> = { blue: "bg-primary", green: "bg-success" };
const PILL: Record<Tone, string> = {
  blue: "border-primary/40 bg-primary/10 text-primary",
  green: "border-success/40 bg-success/15 text-success",
};
const STEPS_BARS: Record<Tone, string[]> = {
  blue: ["bg-primary/10", "bg-primary/15", "bg-primary/25", "bg-primary", "bg-primary/80"],
  green: ["bg-success/10", "bg-success/15", "bg-success/25", "bg-success", "bg-success/80"],
};

// Timeline axis: Nov 2026 – May 2027 (7 months)
const MONTHS = ["Nov ’26", "Dec ’26", "Jan ’27", "Feb ’27", "Mar ’27", "Apr ’27", "May ’27"];
const SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function position(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const monthIndex = (y - 2026) * 12 + (m - 1) - 10;
  const daysInMonth = new Date(y, m, 0).getDate();
  return ((monthIndex + (d - 1) / daysInMonth) / MONTHS.length) * 100;
}
function shortDate(iso: string) {
  const [, m, d] = iso.split("-").map(Number);
  return `${SHORT[m - 1]} ${d}`;
}

function AccentBars() {
  return (
    <div className="flex gap-1.5" aria-hidden="true">
      <span className="h-1 w-10 rounded-full bg-primary" />
      <span className="h-1 w-10 rounded-full bg-success" />
    </div>
  );
}

function SectionHead({ kicker, id, title, text }: { kicker: string; id: string; title: string; text?: string }) {
  return (
    <div className="max-w-3xl">
      <Badge variant="secondary" className="bg-success/15 text-success">{kicker}</Badge>
      <h2
        id={id}
        className="mb-0 mt-4 font-serif text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
      >
        {title}
      </h2>
      {text && <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">{text}</p>}
    </div>
  );
}

function Ring({ percent, color }: { percent: number; color: Tone }) {
  const c = color === "blue" ? "var(--primary)" : "var(--success)";
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex size-14 shrink-0 rounded-full"
      style={{ background: `conic-gradient(${c} ${percent * 3.6}deg, var(--border) 0deg)` }}
    >
      <span className="absolute inset-[5px] rounded-full bg-card" />
    </span>
  );
}

/* ---------- page ---------- */

export default function AdmissionsOverviewPage() {
  // Screenshot order: the two ring cards on top, the two bar cards below.
  const ordered = [...stats.filter((s) => s.percent !== undefined), ...stats.filter((s) => s.percent === undefined)];

  return (
    <main>
      {/* Hero */}
      <section
        className="bg-gradient-to-br from-secondary via-muted to-background px-4 py-10 sm:px-8 sm:py-14"
        aria-labelledby="admissions-heading"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="home-kicker m-0 mb-4 inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
              Admissions
            </p>
            <h1
              id="admissions-heading"
              className="m-0 font-serif text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
            >
              How to Apply
            </h1>
            <p className="mb-0 mt-5 max-w-md text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
              Take the first step toward your future with a simple and guided application process.
            </p>
            <div className="mt-6"><AccentBars /></div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-pioneer-border shadow-md">
            <Image
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80"
              alt="Students collaborating around a table in a bright campus space"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Future starts + stats */}
      <section className="border-t border-pioneer-border bg-muted px-4 py-12 sm:px-8 sm:py-16" aria-labelledby="future-starts-heading">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <div>
            <Badge variant="secondary" className="bg-success/15 text-success">Admissions</Badge>
            <h2
              id="future-starts-heading"
              className="mb-0 mt-4 font-serif text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
            >
              Your Future Starts with Pioneer
            </h2>
            <p className="mb-0 mt-4 max-w-md text-base leading-relaxed text-pioneer-text text-pretty">
              Take the next step towards your goals with the right knowledge, skills, guidance, and opportunities to shape a successful future.
            </p>
          </div>

          <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
            {ordered.map((item, i) => {
              const t = tone(i);
              return (
                <li key={item.label}>
                  <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm">
                    <CardContent className="p-4">
                      {item.percent !== undefined ? (
                        <div className="flex items-center gap-3">
                          <Ring percent={item.percent} color={t} />
                          <div>
                            <p className={cn("m-0 font-serif text-2xl font-bold leading-tight", TEXT[t])}>{item.value}</p>
                            <p className="m-0 text-xs leading-snug text-pioneer-text">{item.label}</p>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-baseline justify-between gap-3">
                            <p className={cn("m-0 font-serif text-2xl font-bold leading-tight", TEXT[t])}>{item.value}</p>
                            <p className="m-0 text-right text-xs leading-snug text-pioneer-text">{item.label}</p>
                          </div>
                          {/* decorative only, not data */}
                          <div className="mt-4 flex gap-1.5" aria-hidden="true">
                            {STEPS_BARS[t].map((c, n) => (
                              <span key={n} className={cn("h-5 flex-1 rounded-md", c)} />
                            ))}
                          </div>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      {/* Steps: one big card, inner boxes + connectors */}
      <section className="border-t border-pioneer-border bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="steps-heading">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            kicker="Your Application Journey"
            id="steps-heading"
            title="Explore Your Programme"
            text="Choose a programme that matches your academic and career goals."
          />

          <Card className="mt-8 gap-0 border-pioneer-border py-0 shadow-sm">
            <CardContent className="p-4 sm:p-6">
              <ol className="m-0 grid list-none grid-cols-1 gap-x-10 gap-y-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
                {steps.map((step, index) => {
                  const isLast = index === steps.length - 1;
                  const t = tone(index);
                  const hasArrow = index % 3 !== 2 && !isLast;
                  return (
                    <li key={step.title} className="contents">
                      <div
                        className={cn(
                          "relative flex h-full flex-col gap-2.5 rounded-xl border p-4",
                          isLast ? "border-success/50 bg-success/10" : "border-pioneer-border bg-muted"
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={cn(
                              "inline-flex size-7 items-center justify-center rounded-full text-xs font-semibold",
                              SOLID[t]
                            )}
                          >
                            {index + 1}
                          </span>
                          <span className={cn("text-[10px] font-semibold uppercase tracking-wider", TEXT[t])}>
                            Step {index + 1}
                          </span>
                        </div>
                        <h3 className="m-0 text-sm font-semibold leading-snug text-pioneer-heading">{step.title}</h3>
                        <p className="m-0 text-xs leading-relaxed text-pioneer-text text-pretty">{step.description}</p>

                        {hasArrow && (
                          <ArrowRight
                            aria-hidden="true"
                            className={cn(
                              "absolute -right-7 top-1/2 hidden size-4 -translate-y-1/2 lg:block",
                              TEXT[tone(index + 1)]
                            )}
                          />
                        )}
                      </div>

                      {/* wrap indicator after the 3rd step */}
                      {index === 2 && (
                        <span
                          aria-hidden="true"
                          className="hidden justify-self-end lg:col-start-3 lg:flex lg:size-6 lg:items-center lg:justify-center lg:self-center lg:justify-self-center lg:rounded-full lg:bg-primary/10 lg:text-primary"
                        >
                          <ChevronDown className="size-3.5" />
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Deadlines */}
      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="deadlines-heading">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <CalendarDays aria-hidden="true" className="size-4" />
            </span>
            <h2
              id="deadlines-heading"
              className="m-0 font-serif text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
            >
              Important Deadlines
            </h2>
          </div>

          <Card className="mt-8 gap-0 border-pioneer-border py-0 shadow-sm">
            <CardContent className="p-4 sm:p-6">
              {/* Header row: month axis (desktop) */}
              <div className="hidden items-center gap-6 border-b border-pioneer-border pb-3 md:grid md:grid-cols-[15rem_1fr]" aria-hidden="true">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-pioneer-text">
                  Application round
                </span>
                <ol className="m-0 grid list-none grid-cols-7 p-0 text-center text-[11px] font-medium text-pioneer-text">
                  {MONTHS.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ol>
              </div>

              <ul className="m-0 mt-3 flex list-none flex-col gap-3 p-0">
                {deadlines.map((item, i) => {
                  const t = tone(i);
                  const left = position(item.start);
                  const width = position(item.end) - left;
                  return (
                    <li
                      key={item.title}
                      className="grid items-center gap-3 rounded-xl bg-muted p-4 md:grid-cols-[15rem_1fr] md:gap-6"
                    >
                      <div>
                        <h3 className="m-0 text-sm font-semibold leading-snug text-pioneer-heading">{item.title}</h3>
                        <p className="m-0 mt-1 text-xs text-pioneer-text">{item.deadline}</p>
                        <p className={cn("m-0 text-xs font-medium", TEXT[t])}>{item.decision}</p>
                      </div>

                      <div className="relative h-9" aria-hidden="true">
                        <span
                          className={cn(
                            "absolute top-1/2 flex h-8 -translate-y-1/2 items-center justify-center overflow-hidden whitespace-nowrap rounded-full border px-6 text-[11px] font-medium",
                            PILL[t]
                          )}
                          style={{ left: `${left}%`, width: `${width}%`, minWidth: "7rem" }}
                        >
                          <span className={cn("absolute left-2.5 size-2 rounded-full", DOT[t])} />
                          {shortDate(item.start)} – {shortDate(item.end)}
                          <span className={cn("absolute right-2.5 size-2 rounded-full", DOT[t])} />
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Requirements */}
      <section className="border-t border-pioneer-border bg-muted px-4 py-12 sm:px-8 sm:py-20" aria-label="Application requirements">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
            <CardContent className="p-6 sm:p-8">
              <p className="m-0 text-[11px] font-semibold uppercase tracking-wider text-success">Application Requirements</p>
              <h2 className="mb-0 mt-2 font-serif text-2xl font-bold leading-tight text-pioneer-heading text-balance sm:text-3xl">
                Required Materials
              </h2>
              <ul className="m-0 mt-5 flex list-none flex-col gap-3 p-0">
                {requiredMaterials.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-pioneer-text">
                    <CircleCheckBig aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
            <CardContent className="p-6 sm:p-8">
              <p className="m-0 text-[11px] font-semibold uppercase tracking-wider text-primary">Application Requirements</p>
              <h2 className="mb-0 mt-2 font-serif text-2xl font-bold leading-tight text-pioneer-heading text-balance sm:text-3xl">
                Optional Materials
              </h2>
              <ul className="m-0 mt-5 flex list-none flex-col gap-3 p-0">
                {optionalMaterials.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-pioneer-text">
                    <CircleCheckBig aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
