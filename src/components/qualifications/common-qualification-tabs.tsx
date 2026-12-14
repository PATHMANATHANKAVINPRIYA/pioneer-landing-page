"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import QualificationCourseCard from "@/components/qualifications/qualification-course-card";
import {
  qualificationLevelLabels,
  type QualificationCourseCardData,
  type QualificationLevelCategory,
} from "@/lib/qualifications-data";
import { cn } from "@/lib/utils";
import type React from "react";

const tabsTriggerClassName =
  "flex-none min-h-9 rounded-full border border-pioneer-border bg-card px-4 py-2 text-xs font-medium text-pioneer-text shadow-none data-active:border-primary data-active:bg-primary data-active:text-primary-foreground";

/** 1 card per row on mobile, 2 on small screens, 3 per row on large screens; centered. */
const cardGridClassName = "flex flex-wrap justify-center gap-5";
const cardItemClassName = "w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.833rem)]";

function EmptyTabPanel({
  areaTitle,
  category,
}: {
  areaTitle: string;
  category: QualificationLevelCategory;
}) {
  const level = qualificationLevelLabels[category].toLowerCase();
  const area = areaTitle.toLowerCase();
  return (
    <div
      className="rounded-2xl border border-dashed border-pioneer-border bg-muted/40 p-6 text-center sm:p-8"
      role="status"
    >
      <p className="m-0 text-base font-semibold text-pioneer-heading">
        No {level} {area} programmes are available yet
      </p>
      <p className="mx-auto mb-0 mt-2 max-w-md text-sm leading-relaxed text-pioneer-text text-pretty">
        Please check back for programme details, or contact our admissions team for guidance on the{" "}
        {area} pathways currently open for enrolment.
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/apply-now"
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/80"
        >
          Apply Now
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline"
        >
          Contact us <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </div>
  );
}

export type CommonQualificationTabsProps = {
  /** Area name used for the tab list label and the empty-tab message. */
  areaTitle: string;
  /** Course cards to group into tabs (see `getQualificationCourseCards`). */
  cards: QualificationCourseCardData[];
  /** Tab categories in display order (see `getQualificationAreaTabs`). */
  tabs: QualificationLevelCategory[];
  /** Optional intro content shown on the left of the tab triggers on desktop. */
  intro?: React.ReactNode;
  className?: string;
};

/**
 * Common, reusable qualification tabs: an "ALL" tab plus one tab per level,
 * each panel rendering `QualificationCourseCard`s 4 per row on large screens.
 * Build `cards`/`tabs` with `getQualificationCourseCards` /
 * `getQualificationAreaTabs` from `src/lib/qualifications-data.ts`.
 */
export default function CommonQualificationTabs({
  areaTitle,
  cards,
  tabs,
  intro,
  className,
}: CommonQualificationTabsProps) {
  const tabIndex = new Map(tabs.map((category, i) => [category, i]));
  // "All" shows courses grouped by tab order, keeping data order within a level.
  const allCards = cards
    .map((card, index) => ({ card, index }))
    .sort(
      (a, b) =>
        (tabIndex.get(a.card.category) ?? tabs.length) - (tabIndex.get(b.card.category) ?? tabs.length) ||
        a.index - b.index
    )
    .map(({ card }) => card);

  return (
    <Tabs defaultValue="all" className={cn("mt-8 flex flex-col gap-8", className)}>
      <div className={cn(intro ? "flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between" : undefined)}>
        {intro ? <div className="min-w-0 lg:w-1/3">{intro}</div> : null}
        <TabsList
          aria-label={`${areaTitle} qualification levels`}
          className={cn(
            "h-auto w-full flex-wrap justify-start gap-2 bg-transparent p-0",
            intro && "lg:w-2/3 lg:justify-center"
          )}
        >
          <TabsTrigger value="all" className={tabsTriggerClassName}>
            ALL
          </TabsTrigger>
          {tabs.map((category) => (
            <TabsTrigger key={category} value={category} className={tabsTriggerClassName}>
              {qualificationLevelLabels[category].toUpperCase()}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      <TabsContent value="all" className="mt-0 w-full min-w-0">
        <div className={cardGridClassName}>
          {allCards.map((card) => (
            <div key={card.id} className={cardItemClassName}>
              <QualificationCourseCard card={card} />
            </div>
          ))}
        </div>
      </TabsContent>

      {tabs.map((category) => {
        const tabCards = cards.filter((card) => card.category === category);
        return (
          <TabsContent key={category} value={category} className="mt-0 w-full min-w-0">
            {tabCards.length ? (
              <div className={cardGridClassName}>
                {tabCards.map((card) => (
                  <div key={card.id} className={cardItemClassName}>
                    <QualificationCourseCard card={card} />
                  </div>
                ))}
              </div>
            ) : (
              <EmptyTabPanel areaTitle={areaTitle} category={category} />
            )}
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
