import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { QualificationCourseCardData } from "@/lib/qualifications-data";

/**
 * The one course card layout used for every qualification course.
 * Data comes from `src/lib/qualifications-data.ts` (see `getQualificationCourseCards`).
 */
export default function QualificationCourseCard({ card }: { card: QualificationCourseCardData }) {
  const { badge, duration, title, description, href, comingSoon, Icon } = card;

  if (comingSoon) {
    return (
      <Card aria-disabled="true" className="h-full gap-0 border-pioneer-border bg-muted/40 py-0 shadow-sm">
        <CardContent className="flex h-full flex-col p-6 lg:p-5">
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-pioneer-brand">
              <Icon aria-hidden="true" className="size-6" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col items-end">
              <Badge
                variant="secondary"
                className="h-auto max-w-full whitespace-normal bg-primary/10 text-right text-pioneer-brand"
              >
                {badge}
              </Badge>
            </div>
          </div>

          <h3 className="mt-6 mb-0 text-xl font-bold leading-tight text-pioneer-heading text-balance">{title}</h3>
          <p className="mb-0 mt-3 pb-6 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>

          <span
            aria-disabled="true"
            className="mt-auto inline-flex cursor-not-allowed items-center gap-2 border-t border-border pt-4 text-sm font-semibold text-muted-foreground"
          >
            <span>{badge}</span>
          </span>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
      <CardContent className="flex h-full flex-col p-6 lg:p-5">
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-pioneer-brand">
            <Icon aria-hidden="true" className="size-6" />
          </span>

          {/* Line 1: level (HND / Diploma / …). Line 2: duration. */}
          <div className="flex min-w-0 flex-1 flex-col items-end gap-1.5">
            <Badge
              variant="secondary"
              className="h-auto max-w-full whitespace-normal bg-success/15 text-right text-green-text"
            >
              {badge}
            </Badge>
            {duration && (
              <Badge
                variant="secondary"
                className="h-auto max-w-full whitespace-normal bg-primary/10 text-right text-pioneer-brand"
              >
                {duration}
              </Badge>
            )}
          </div>
        </div>

        <h3 className="mt-6 mb-0 text-xl font-bold leading-tight text-pioneer-heading text-balance">{title}</h3>
        <p className="mb-0 mt-3 pb-6 text-sm leading-relaxed text-pioneer-text text-pretty">{description}</p>

        {/* View Details and Apply Now stay on one row */}
        <div className="mt-auto flex flex-nowrap items-center justify-between gap-2 border-t border-border pt-4">
          {href ? (
            <Link
              href={href}
              className="group inline-flex min-w-0 items-center gap-1.5 whitespace-nowrap rounded-md text-[13px] font-semibold text-pioneer-brand no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              View Details
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          ) : null}

          <Link
            href="/apply-now"
            className="group ml-auto inline-flex min-h-8 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground no-underline transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Apply Now
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}