import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Globe2,
  Layers,
  type LucideIcon,
  Users,
} from "lucide-react";

type Milestone = {
  year: string;
  title: string;
  descriptions: string[];
  students: string;
};

const milestones: Milestone[] = [
  {
    year: "2019",
    title: "Pioneer International Campus Established",
    descriptions: ["Began our journey with a vision to make practical, career-focused education more accessible."],
    students: "80",
  },
  {
    year: "2020",
    title: "Partnership with QUALIFI",
    descriptions: [
      "Partnered with QUALIFI to expand access to qualifications supporting professional development and further study.",
    ],
    students: "160",
  },
  {
    year: "2021",
    title: "A Growing Learning Community",
    descriptions: [
      "Continued to develop our educational offerings and student support as our learning community grew.",
    ],
    students: "320",
  },
  {
    year: "2022",
    title: "University of Gloucestershire Partnership",
    descriptions: ["Expanded higher education opportunities through a partnership with the University of Gloucestershire."],
    students: "600",
  },
  {
    year: "2022",
    title: "Expansion of Pioneer's Education Network",
    descriptions: ["Marked a new stage of growth for Pioneer International Campus and Pioneer Qualifications."],
    students: "850",
  },
  {
    year: "2024",
    title: "UKCEA Collaboration Proposal",
    descriptions: ["Advanced a proposal for collaboration with UKCEA to broaden future learning opportunities."],
    students: "1,100",
  },
  {
    year: "2025",
    title: "Expanded International Collaborations",
    descriptions: [
      "Secured approvals with UKCEA, UKCCL, and ECU, expanding Pioneer's international education network.",
      "Expanded international study opportunities through partnerships with City University Malaysia.",
    ],
    students: "1,350",
  },
  {
    year: "2026",
    title: "New University Partnerships & TVEC Registration",
    descriptions: [
      "Expanded international study opportunities through partnerships with Daffodil International University, Bangladesh.",
      "Secured TVEC registration under P09/0319, covering four certificate courses.",
    ],
    students: "To be updated",
  },
];

const highlights: Array<{
  value: string;
  label: string;
  tone: "blue" | "green" | "plain";
  Icon: LucideIcon;
}> = [
  { value: "2019", label: "Year established", tone: "blue", Icon: CalendarDays },
  { value: "1,500+", label: "Learners each year", tone: "green", Icon: Users },
  { value: "Diverse Disciplines", label: "Academic & professional study", tone: "plain", Icon: Layers },
  { value: "International Partnerships", label: "Expanding learning opportunities", tone: "plain", Icon: Globe2 },
];

const toneClass = {
  blue: "border-transparent bg-primary text-primary-foreground",
  green: "border-transparent bg-success text-success-foreground",
  plain: "border-pioneer-border bg-card text-card-foreground",
} as const;

function HistoryHero() {
  return (
    <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16" aria-labelledby="history-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col items-start">
          <p className="home-kicker home-reveal m-0 mb-4">Since 2019</p>
          <h1
            id="history-heading"
            className="home-reveal home-reveal-delay-1 m-0 text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
          >
            Our History &amp; Heritage
          </h1>
          <p className="home-reveal home-reveal-delay-2 mb-0 mt-5 max-w-xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            Founded in 2019 as Pioneer Education (Pvt) Ltd, Pioneer began with a focus on IT and business education. Over the years, we expanded into management, health, languages, and design, creating broader learning opportunities for students across Sri Lanka. Through international partnerships and a growing commitment to practical learning, Pioneer continues to support students in building their skills, advancing their careers, and pursuing further education.
          </p>
          <div className="mt-6 flex items-center gap-2" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-primary" />
            <span className="h-1 w-10 rounded-full bg-success" />
          </div>
        </div>
        <div className="home-reveal home-reveal-delay-2 relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:aspect-[16/10]">
          <Image
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80"
            alt="Students walking and gathering in the courtyard of the Pioneer campus building"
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

function HighlightsSection() {
  return (
    <section className="bg-muted px-4 pb-12 sm:px-8 sm:pb-20" aria-label="Pioneer at a glance">
      <ul className="m-0 mx-auto grid max-w-7xl list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map(({ value, label, tone, Icon }) => (
          <li
            key={value}
            className={`mv-reveal flex min-h-36 flex-col justify-between gap-6 rounded-2xl border p-5 ${toneClass[tone]}`}
          >
            <Icon aria-hidden="true" className="size-5 opacity-80" />
            <div>
              <p className="m-0 text-2xl font-bold leading-tight text-balance sm:text-3xl">{value}</p>
              <p className="mb-0 mt-1 text-xs font-medium uppercase tracking-[0.12em] opacity-80">{label}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function MilestonesSection() {
  return (
    <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="milestones-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex max-w-3xl flex-col items-start gap-3 sm:mb-10">
          <p className="home-kicker m-0">2019 – 2026</p>
          <h2 id="milestones-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            Institutional Milestones
          </h2>
        </div>

        <div className="overflow-hidden rounded-2xl border border-pioneer-border bg-card text-card-foreground">
          <div
            aria-hidden="true"
            className="hidden gap-6 border-b border-pioneer-border bg-muted px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-pioneer-text md:grid md:grid-cols-[4.5rem_1.1fr_2fr_7rem]"
          >
            <span>Year</span>
            <span>Milestone</span>
            <span>Description</span>
            <span className="text-right">Students</span>
          </div>
          <ol className="m-0 list-none p-0">
            {milestones.map(({ year, title, descriptions, students }) => (
              <li
                key={title}
                className="mv-reveal grid gap-3 border-b border-pioneer-border px-5 py-5 last:border-b-0 md:grid-cols-[4.5rem_1.1fr_2fr_7rem] md:items-start md:gap-6 md:px-6"
              >
                <span className="inline-flex w-fit items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-pioneer-brand">
                  {year}
                </span>
                <h3 className="m-0 text-base font-semibold leading-snug text-pioneer-heading text-balance">{title}</h3>
                <div className="flex flex-col gap-2">
                  {descriptions.map((text) => (
                    <p key={text} className="m-0 text-sm leading-relaxed text-pioneer-text text-pretty">
                      {text}
                    </p>
                  ))}
                </div>
                <p className="m-0 flex items-baseline justify-between gap-2 border-t border-pioneer-border pt-3 text-sm md:justify-end md:border-t-0 md:pt-0 md:text-right">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-pioneer-text md:sr-only">
                    Students
                  </span>
                  <span
                    className={
                      students === "To be updated"
                        ? "text-xs text-pioneer-text"
                        : "text-base font-bold text-pioneer-brand"
                    }
                  >
                    {students}
                  </span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function HistoryCta() {
  return (
    <section className="bg-brand-surface px-4 py-12 text-primary-foreground sm:px-8 sm:py-16" aria-labelledby="history-cta-heading">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 id="history-cta-heading" className="m-0 text-2xl font-bold leading-tight text-balance sm:text-3xl">
            Be part of the next chapter.
          </h2>
          <p className="mb-0 mt-3 text-base leading-relaxed text-primary-foreground/90">
            Talk with our team about programmes, pathways, and how Pioneer can support your goals.
          </p>
        </div>
        <Link href="/#contact" className="home-primary-link group">
          Contact us
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
        </Link>
      </div>
    </section>
  );
}

export default function HistoryPage() {
  return (
    <main id="main-content">
      <HistoryHero />
      <HighlightsSection />
      <MilestonesSection />
      <HistoryCta />
    </main>
  );
}
