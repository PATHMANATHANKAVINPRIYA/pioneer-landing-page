import Link from "next/link";
import { ArrowRight, CheckCircle2, BookOpenText, Headphones, Mic, PenLine } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const testSections = [
  {
    title: "Listening",
    detail: "4 sections, 40 questions, 30 minutes",
    Icon: Headphones,
  },
  {
    title: "Speaking",
    detail: "Interview, 15 minutes",
    Icon: Mic,
  },
  {
    title: "Reading",
    detail: "Different for Academic or General Training – 3 sections, 40 questions, 60 minutes",
    Icon: BookOpenText,
  },
  {
    title: "Writing",
    detail: "Different for Academic or General Training – 2 pieces of writing, 60 minutes",
    Icon: PenLine,
  },
];

const entryRequirements = [
  "Age 17+ in the year of registration.",
  "Mathematics to GCSE Level (Grade C) or equivalent.",
  "English to GCSE Level (Grade C) or equivalent.",
  "We will accept every application on its own terms even if you don’t meet the standard specifications. Our Admissions Panel will assess whether you have any alternative / incomplete credentials or work experience appropriate for program entry.",
];

export default function IeltsPage() {
  return (
    <main id="main-content">
      <section className="bg-brand-surface px-4 py-12 text-primary-foreground sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <Badge variant="secondary" className="mt-6 bg-primary-foreground/15 text-primary-foreground">
            International English Language
          </Badge>
          <h1 className="mt-5 mb-0 max-w-4xl text-4xl font-bold leading-[1.06] text-balance sm:text-6xl">
            IELTS
          </h1>
          <p className="mb-0 mt-5 max-w-3xl text-base leading-relaxed text-primary-foreground/90 text-pretty sm:text-lg">
            IELTS is designed to assess the language ability of candidates who need to study or work where English is used as the language of communication.
          </p>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="ielts-overview-heading">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="home-kicker m-0 mb-3">Course Overview</p>
            <h2 id="ielts-overview-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              Prepare for global opportunities
            </h2>
            <p className="mb-0 mt-5 text-base leading-relaxed text-pioneer-text text-pretty">
              IELTS is required for entry to university in the UK and other countries.
            </p>
            <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
              IELTS is recognized by universities and employers in many countries, including Australia, Canada, Ireland, New Zealand, the UK and the USA. It is also recognized by professional bodies, immigration authorities and other government agencies. More than 1.4 million people a year take the test.
            </p>
            <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
              You can choose between the Academic or General Training versions of the test. All candidates do the same Listening and Speaking sections.
            </p>

            <Card className="mt-8 gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6">
                <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-pioneer-brand">Entry Requirements</p>
                <ul className="m-0 mt-4 space-y-3 p-0 list-none">
                  {entryRequirements.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-pioneer-text">
                      <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-green-text" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div>
            <p className="home-kicker m-0 mb-3">Mandatory Units</p>
            <h3 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">Test Sections</h3>
            <div className="mt-6 space-y-4">
              {testSections.map(({ title, detail, Icon }) => (
                <Card key={title} className="gap-0 border-pioneer-border py-0 shadow-sm">
                  <CardContent className="flex gap-4 p-5">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-pioneer-brand">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <div>
                      <p className="m-0 text-base font-semibold text-pioneer-heading">{title}</p>
                      <p className="mb-0 mt-1.5 text-sm leading-relaxed text-pioneer-text">{detail}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/apply-now"
                className="inline-flex min-w-40 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/80"
              >
                Apply Now
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
