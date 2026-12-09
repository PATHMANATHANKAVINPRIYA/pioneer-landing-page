"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import CommonQualificationTabs from "@/components/qualifications/common-qualification-tabs";
import {
  getQualificationArea,
  getQualificationAreaTabs,
  getQualificationCourseCards,
} from "@/lib/qualifications-data";

/**
 * The one area page layout used for every qualification area.
 * All copy and course data comes from `src/lib/qualifications-data.ts`.
 * Course tabs/cards are rendered by the reusable `CommonQualificationTabs`
 * (4 qualification cards per row on large screens).
 */
export default function QualificationAreaPage({ areaSlug }: { areaSlug: string }) {
  const area = getQualificationArea(areaSlug);
  if (!area) return null;

  const cards = getQualificationCourseCards(area);
  const tabs = getQualificationAreaTabs(area);

  return (
    <main>
      <section className="bg-primary px-4 py-12 text-primary-foreground sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <Badge variant="secondary" className="bg-primary-foreground/15 text-primary-foreground">
              {area.title}
            </Badge>
            <h1 className="mt-5 mb-0 max-w-4xl text-4xl font-bold leading-[1.06] text-balance sm:text-6xl">
              {area.headline ?? area.description}
            </h1>
            {area.heroIntro && (
              <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/90 text-pretty sm:text-lg">
                {area.heroIntro}
              </p>
            )}
          </div>

          {area.findCourses && (
            <Card className="gap-0 border-primary-foreground/15 bg-primary-foreground/10 py-0 text-primary-foreground shadow-none">
              <CardContent className="p-6">
                <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground/75">
                  Find Courses
                </p>
                <p className="mb-0 mt-4 text-sm leading-relaxed text-primary-foreground/85 text-pretty">
                  {area.findCourses}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      <section
        className="bg-background px-4 py-12 sm:px-8 sm:py-20"
        aria-labelledby={`${area.slug}-courses-heading`}
      >
        <div className="mx-auto max-w-7xl">
          <p className="home-kicker m-0 mb-3">Find Courses</p>
          <h2
            id={`${area.slug}-courses-heading`}
            className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            {area.title} Programmes
          </h2>
          {area.coursesIntro && (
            <p className="mb-0 mt-4 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty">
              {area.coursesIntro}
            </p>
          )}

          <CommonQualificationTabs areaTitle={area.title} cards={cards} tabs={tabs} />
        </div>
      </section>
    </main>
  );
}
