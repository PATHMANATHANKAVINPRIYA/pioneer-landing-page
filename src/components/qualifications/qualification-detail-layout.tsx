import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Clock3,
  GraduationCap,
  Languages,
  Monitor,
  NotebookPen,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  allQualifications,
  getQualificationHref,
  qualificationAreas,
  type QualificationDetail,
} from "@/lib/qualifications-data";

/** Areas that have their own landing page under `/qualifications/{slug}`. */
const areasWithLandingPage = new Set(["accountancy", "business", "computing", "education", "health", "modeling", "hrm", "psychology"]);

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
    <div className="grid grid-cols-[auto_1fr] items-start gap-x-3 border-t border-border py-3 first:border-t-0 first:pt-0 last:pb-0">
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{label}</dt>
      <dd className="col-start-2 m-0 mt-0.5 text-sm font-medium text-pioneer-heading">{value}</dd>
    </div>
  );
}

/**
 * The one reusable layout shown after clicking "View Details" on any
 * qualification course card.
 *
 * Rendered by `src/app/qualifications/[area]/[qualification]/layout.tsx`
 * for every qualification detail route, so each detail page only supplies
 * its own body content (`children`, see `QualificationDetailPage`) — the
 * breadcrumb hero, apply/back actions, hero image, qualification-details
 * sidebar, and related-qualifications links are shared here and driven
 * entirely by the `qualification` record from
 * `src/lib/qualifications-data.ts`.
 */
export default function QualificationDetailLayout({
  qualification,
  children,
}: {
  qualification: QualificationDetail;
  children: ReactNode;
}) {
  const { detail } = qualification;
  const area = qualificationAreas.find((a) => a.slug === qualification.areaSlug);
  const image = area?.image ?? "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80";
  const areaHref = areasWithLandingPage.has(qualification.areaSlug)
    ? `/qualifications/${qualification.areaSlug}`
    : `/qualifications#${qualification.areaSlug}`;
  const relatedQualifications = allQualifications
    .filter((item) => item.areaSlug === qualification.areaSlug && item.slug !== qualification.slug)
    .slice(0, 5);

  return (
    <main id="main-content">
      <section className="bg-muted px-4 py-8 sm:px-8 sm:py-12">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-muted-foreground">
            <Link href="/" className="text-pioneer-brand no-underline hover:underline">Home</Link>
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <Link href="/qualifications" className="text-pioneer-brand no-underline hover:underline">Qualifications</Link>
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <Link href={areaHref} className="text-pioneer-brand no-underline hover:underline">
              {qualification.areaTitle}
            </Link>
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <span aria-current="page" className="text-pioneer-heading">{detail.title}</span>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="bg-success/15 text-green-text">{qualification.areaTitle}</Badge>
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
              {/* The single Apply Now on this page: kept in the hero so it is
                  above the fold on mobile and desktop. Do not add another
                  one in the sidebar or page body. */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/apply-now"
                  className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm no-underline transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:w-auto"
                >
                  Apply Now
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                  />
                </Link>
                <Link
                  href={areaHref}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 py-2.5 text-sm font-medium text-pioneer-heading shadow-sm no-underline transition-colors hover:bg-muted hover:text-pioneer-brand focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:w-auto"
                >
                  <ArrowLeft aria-hidden="true" className="size-4 shrink-0" />
                  Back to {qualification.areaTitle} Qualifications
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
          <div>{children}</div>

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

            {relatedQualifications.length > 0 && (
              <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
                <CardContent className="p-6">
                  <h2 className="m-0 text-lg font-semibold text-pioneer-heading">
                    More {qualification.areaTitle} qualifications
                  </h2>
                  <ul className="m-0 mt-4 list-none space-y-1 p-0">
                    {relatedQualifications.map((related) => (
                      <li key={`${related.areaSlug}/${related.slug}`}>
                        <Link
                          href={getQualificationHref(related.areaSlug, related.slug)}
                          className="group flex items-center justify-between gap-3 rounded-lg px-2 py-2 text-sm font-medium text-pioneer-heading no-underline transition-colors hover:bg-muted hover:text-pioneer-brand"
                        >
                          <span>{related.detail.title}</span>
                          <ArrowRight
                            aria-hidden="true"
                            className="size-4 shrink-0 text-pioneer-brand transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </aside>
        </div>
      </section>
    </main>
  );
}
