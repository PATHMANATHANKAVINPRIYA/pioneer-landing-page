import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, GraduationCap, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { programmeAreas, type ProgrammeSubject } from "@/components/programmes/programmes-data";

export default function ProgrammeSubjectPage({ subject }: { subject: ProgrammeSubject }) {
  const area = programmeAreas.find((a) => a.slug === subject.areaSlug);
  const related = (area?.subjects ?? []).filter((s) => s.slug !== subject.slug).slice(0, 4);

  return (
    <main>
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
            <Link href="/programmes" className="inline-flex items-center gap-2 text-pioneer-brand no-underline">
              <ArrowLeft aria-hidden="true" className="size-4" />
              Programmes
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link href={`/programmes/${subject.areaSlug}`} className="text-pioneer-brand no-underline hover:underline">
              {subject.area}
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="bg-success/15 text-success">{subject.area}</Badge>
            <Badge variant="secondary" className="bg-primary/10 text-pioneer-brand">{subject.level}</Badge>
          </div>
          <h1 className="mt-5 mb-0 max-w-4xl text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl">
            {subject.title}
          </h1>
          <p className="mb-0 mt-5 max-w-3xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            {subject.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/apply-now" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/80">
              Apply Now
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link href="/contact" className="inline-flex min-h-10 items-center justify-center rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-pioneer-heading no-underline transition-colors hover:bg-muted">
              Ask a Question
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="home-kicker m-0 mb-3">Programme Overview</p>
            <h2 className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
              What you’ll learn
            </h2>
            <p className="mb-0 mt-5 text-base leading-relaxed text-pioneer-text text-pretty">
              {subject.overview}
            </p>

            <Card className="mt-8 gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6">
                <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-pioneer-brand">Key Highlights</p>
                <ul className="m-0 mt-4 grid gap-3 p-0 list-none sm:grid-cols-2">
                  {subject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-pioneer-text">
                      <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-5">
            <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6">
                <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-pioneer-brand">Qualification</p>
                <p className="mb-0 mt-3 text-base font-semibold text-pioneer-heading">{subject.level}</p>
                <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text">
                  View all subjects and qualification pathways within <span className="font-medium text-pioneer-heading">{subject.area}</span>.
                </p>
                <Link href={`/programmes/${subject.areaSlug}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline">
                  View Qualification
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </CardContent>
            </Card>

            <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6">
                <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-pioneer-brand">Programme Details</p>
                <dl className="m-0 mt-4 space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock3 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
                    <div>
                      <dt className="text-sm font-medium text-pioneer-heading">Duration</dt>
                      <dd className="m-0 text-sm text-pioneer-text">{subject.duration}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <GraduationCap aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
                    <div>
                      <dt className="text-sm font-medium text-pioneer-heading">Level</dt>
                      <dd className="m-0 text-sm text-pioneer-text">{subject.level}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
                    <div>
                      <dt className="text-sm font-medium text-pioneer-heading">Study Mode</dt>
                      <dd className="m-0 text-sm text-pioneer-text">{subject.studyMode}</dd>
                    </div>
                  </div>
                </dl>
              </CardContent>
            </Card>

            <Card className="gap-0 border-pioneer-border bg-muted py-0 shadow-sm">
              <CardContent className="p-6">
                <h3 className="m-0 text-lg font-semibold text-pioneer-heading">Ready to get started?</h3>
                <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text">Apply now or contact our team for guidance on this programme.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href="/apply-now" className="inline-flex min-h-10 items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/80">
                    Apply Now
                  </Link>
                  <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline">
                    Contact us <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-muted px-4 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-7xl">
            <p className="home-kicker m-0 mb-3">Related Subjects</p>
            <h2 className="m-0 text-2xl font-bold text-pioneer-heading sm:text-3xl">More in {subject.area}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <Link key={item.slug} href={`/programmes/${item.areaSlug}/${item.slug}`} className="rounded-2xl border border-pioneer-border bg-card p-5 no-underline shadow-sm transition-shadow hover:shadow-md">
                  <p className="m-0 text-base font-semibold text-pioneer-heading">{item.title}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand">
                    View Subject <ArrowRight aria-hidden="true" className="size-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
