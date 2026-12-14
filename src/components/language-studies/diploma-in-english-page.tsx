import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const details = [
  { label: "Qualification Title", value: "Diploma In English" },
  { label: "Duration", value: "4 Months" },
  { label: "Overall Grading Type", value: "Pass / Fail" },
  { label: "Assessment Methods", value: "Coursework" },
  { label: "Language of Assessment", value: "English" },
];

const mandatoryUnits = [
  "Introduction to English",
  "Effective Communication Skills",
  "Effective Presentation Skills",
  "Proper Grammar Usage",
  "Literary Devices",
  "Academic Writing",
  "Professional Writing",
  "Collaborative Learning",
];

export default function DiplomaInEnglishPage() {
  return (
    <main id="main-content">
      <section className="bg-brand-surface px-4 py-12 text-primary-foreground sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <Badge variant="secondary" className="mt-6 bg-primary-foreground/15 text-primary-foreground">
            Language Studies
          </Badge>
          <h1 className="mt-5 mb-0 max-w-4xl text-4xl font-bold leading-[1.06] text-balance sm:text-6xl">
            Diploma in English
          </h1>
          <p className="mb-0 mt-5 max-w-3xl text-base leading-relaxed text-primary-foreground/90 text-pretty sm:text-lg">
            Enhance your proficiency in English and build confidence for academic, professional, and global opportunities.
          </p>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20" aria-labelledby="english-overview-heading">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="home-kicker m-0 mb-3">Course Overview</p>
            <h2 id="english-overview-heading" className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              Build strong English skills for every context
            </h2>
            <p className="mb-0 mt-5 text-base leading-relaxed text-pioneer-text text-pretty">
              The Diploma in English is designed to enhance students’ proficiency in the English language, covering essential skills in reading, writing, listening, and speaking. This program focuses on comprehensive language development, enabling students to communicate effectively in various contexts.
            </p>
            <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
              It includes grammar, vocabulary, and pronunciation modules, along with practical exercises in academic and professional writing. The curriculum integrates cultural studies to provide a deeper understanding of English-speaking environments. Ideal for non-native speakers, this diploma prepares students for further academic pursuits, career advancement, and global opportunities, fostering confidence and competence in the English language.
            </p>

            <Card className="mt-8 gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-0">
                <div className="border-b border-pioneer-border px-6 py-4">
                  <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-pioneer-brand">Programme Details</p>
                </div>
                <dl className="m-0 divide-y divide-border">
                  {details.map((item) => (
                    <div key={item.label} className="grid gap-1 px-6 py-4 sm:grid-cols-[220px_1fr] sm:items-center">
                      <dt className="text-sm font-medium text-pioneer-heading">{item.label}</dt>
                      <dd className="m-0 text-sm text-pioneer-text">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
          </div>

          <div>
            <p className="home-kicker m-0 mb-3">Mandatory Units</p>
            <h3 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">What you will study</h3>
            <Card className="mt-6 gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6">
                <ul className="m-0 space-y-3 p-0 list-none">
                  {mandatoryUnits.map((unit) => (
                    <li key={unit} className="flex items-start gap-3 text-sm leading-relaxed text-pioneer-text">
                      <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-green-text" />
                      <span>{unit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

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
