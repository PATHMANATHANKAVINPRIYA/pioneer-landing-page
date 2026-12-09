import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronRight,
  Clock3,
  GraduationCap,
  Languages,
  Monitor,
  NotebookPen,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { programmeAreas, type ProgrammeQualification } from "@/components/programmes/programmes-data";

function ListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-10">
      <h2 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">{title}</h2>
      <ul className="m-0 mt-4 space-y-3 p-0 list-none">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-pioneer-text sm:text-base">
            <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Clock3;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 border-t border-border py-3 first:border-t-0 first:pt-0 last:pb-0">
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
      <div className="min-w-0">
        <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{label}</dt>
        <dd className="m-0 mt-0.5 text-sm font-medium text-pioneer-heading">{value}</dd>
      </div>
    </div>
  );
}

export default function QualificationDetailPage({ qualification }: { qualification: ProgrammeQualification }) {
  const { detail } = qualification;
  const area = programmeAreas.find((a) => a.slug === qualification.areaSlug);
  const image = area?.image ?? "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80";

  return (
    <main>
      <section className="bg-muted px-4 py-8 sm:px-8 sm:py-12">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-muted-foreground">
            <Link href="/" className="text-pioneer-brand no-underline hover:underline">Home</Link>
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <Link href="/qualifications" className="text-pioneer-brand no-underline hover:underline">Qualifications</Link>
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <Link href={`/programmes/${qualification.areaSlug}`} className="text-pioneer-brand no-underline hover:underline">
              {qualification.areaTitle}
            </Link>
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <span aria-current="page" className="text-pioneer-heading">{detail.title}</span>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="bg-success/15 text-success">{qualification.areaTitle}</Badge>
                <Badge variant="secondary" className="bg-primary/10 text-pioneer-brand">{detail.label}</Badge>
              </div>
              <h1 className="mt-5 mb-0 max-w-4xl text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl">
                {detail.title}
              </h1>
              {detail.intro && (
                <p className="mb-0 mt-5 max-w-3xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
                  {detail.intro}
                </p>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/apply-now"
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/80"
                >
                  Apply Now
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link
                  href={`/programmes/${qualification.areaSlug}/${qualification.subjectSlug}`}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-pioneer-heading no-underline transition-colors hover:bg-muted"
                >
                  <ArrowLeft aria-hidden="true" className="size-4" />
                  Back to {qualification.subjectTitle}
                </Link>
              </div>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-pioneer-border shadow-sm">
              <Image
                src={image}
                alt={`${detail.title} at Pioneer International Campus`}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="home-kicker m-0 mb-3">Course Overview</p>
            <h2 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">Course Overview</h2>
            <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
              {detail.overview}
            </p>

            {detail.qualificationStructure && (
              <section className="mt-10">
                <h2 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">Qualification Structure</h2>
                <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
                  {detail.qualificationStructure}
                </p>
              </section>
            )}

            {detail.semesters?.length ? (
              <section className="mt-10">
                <h2 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">Course Modules</h2>
                <div className="mt-4 space-y-4">
                  {detail.semesters.map((semester) => (
                    <Card key={semester.label} className="gap-0 border-pioneer-border py-0 shadow-sm">
                      <CardContent className="p-5">
                        <h3 className="m-0 text-lg font-semibold text-pioneer-heading">{semester.label}</h3>
                        <ul className="m-0 mt-3 grid gap-2.5 p-0 list-none sm:grid-cols-2">
                          {semester.units.map((unit) => (
                            <li key={unit} className="flex items-start gap-2.5 text-sm leading-relaxed text-pioneer-text">
                              <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
                              <span>{unit}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            ) : null}

            {detail.entryRequirements?.length ? (
              <ListSection title="Entry Requirements" items={detail.entryRequirements} />
            ) : null}

            {detail.units?.length ? (
              <section className="mt-10">
                <h2 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">Mandatory Unit</h2>
                <ul className="m-0 mt-4 grid gap-3 p-0 list-none sm:grid-cols-2">
                  {detail.units.map((unit) => (
                    <li key={unit} className="flex items-start gap-3 rounded-xl border border-pioneer-border bg-card px-4 py-3 text-sm leading-relaxed text-pioneer-text shadow-sm">
                      <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
                      <span>{unit}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {detail.progression?.length ? (
              <ListSection title="Progression to Other Programmes" items={detail.progression} />
            ) : null}

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/apply-now"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/80"
              >
                Apply Now
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline">
                Ask a question <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
              <CardContent className="p-6">
                <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-pioneer-brand">Qualification Details</p>
                <dl className="m-0 mt-4">
                  <DetailRow icon={GraduationCap} label="Qualification Title" value={detail.qualificationTitle ?? detail.title} />
                  <DetailRow icon={Clock3} label="Duration" value={detail.duration} />
                  {detail.totalCreditValue && <DetailRow icon={BadgeCheck} label="Total Credit Value" value={detail.totalCreditValue} />}
                  {detail.guidedLearningHours && <DetailRow icon={Clock3} label="Guided Learning Hours (GLH)" value={detail.guidedLearningHours} />}
                  {detail.gradingType && <DetailRow icon={NotebookPen} label="Overall Grading Type" value={detail.gradingType} />}
                  {detail.assessmentMethods && <DetailRow icon={NotebookPen} label="Assessment Methods" value={detail.assessmentMethods} />}
                  {detail.languageOfAssessment && <DetailRow icon={Languages} label="Language of Assessment" value={detail.languageOfAssessment} />}
                  {detail.deliveryMode && <DetailRow icon={Monitor} label="Delivery Mode" value={detail.deliveryMode} />}
                </dl>
              </CardContent>
            </Card>

            <Card className="gap-0 border-pioneer-border bg-muted py-0 shadow-sm">
              <CardContent className="p-6">
                <h2 className="m-0 text-lg font-semibold text-pioneer-heading">Ready to apply?</h2>
                <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text">
                  Start your application for the {detail.title} or talk to our admissions team for guidance.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="/apply-now"
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/80"
                  >
                    Apply Now
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                  <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline">
                    Contact us <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>
    </main>
  );
}
