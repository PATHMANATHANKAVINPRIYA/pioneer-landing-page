"use client";

import Link from "next/link";
import { ArrowLeft, ChevronRight, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CommonQualificationTabs from "@/components/qualifications/common-qualification-tabs";
import {
  getQualificationArea,
  getQualificationAreaTabs,
  getQualificationCourseCards,
} from "@/lib/qualifications-data";
import { cn } from "@/lib/utils";

export default function QualificationAreaPage({ areaSlug }: { areaSlug: string }) {
  const area = getQualificationArea(areaSlug);
  if (!area) return null;

  const cards = getQualificationCourseCards(area);
  const tabs = getQualificationAreaTabs(area);

  return (
    <main className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-secondary via-muted to-background px-4 py-14 sm:px-8 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-primary/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-0 -z-10 size-80 rounded-full bg-success/10 blur-3xl"
        />

        <div className="mx-auto max-w-7xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-pioneer-text"
          >
            <Link href="/" className="hover:text-pioneer-brand hover:underline">
              Home
            </Link>
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <Link href="/qualifications" className="hover:text-pioneer-brand hover:underline">
              Qualifications
            </Link>
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <span className="font-semibold text-pioneer-heading">{area.title}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-pioneer-brand backdrop-blur">
                <span aria-hidden="true" className="size-2 rounded-full bg-success" />
                {area.title}
              </span>

              <h1 className="mb-0 mt-5 max-w-3xl font-serif text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-5xl lg:text-6xl">
                {area.headline ?? area.description}
              </h1>

              <div aria-hidden="true" className="mt-6 flex gap-1.5">
                <span className="h-1 w-14 rounded-full bg-primary" />
                <span className="h-1 w-6 rounded-full bg-success" />
              </div>

              {area.heroIntro && (
                <p className="mb-0 mt-6 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
                  {area.heroIntro}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#courses" className={cn(buttonVariants({ size: "lg" }))}>
                  Browse Programmes
                </a>
                <Link
                  href="/qualifications"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                >
                  <ArrowLeft aria-hidden="true" className="size-4" />
                  All Qualifications
                </Link>
              </div>
            </div>

            {area.findCourses && (
              <Card className="gap-0 border-border bg-background/80 py-0 shadow-lg backdrop-blur">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-pioneer-brand">
                      <Search aria-hidden="true" className="size-5" />
                    </span>
                    <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-pioneer-brand">
                      Find Courses
                    </p>
                  </div>
                  <p className="mb-0 mt-4 text-sm leading-relaxed text-pioneer-text text-pretty sm:text-base">
                    {area.findCourses}
                  </p>
                  <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
                    <Badge variant="secondary" className="bg-success/15 text-success">
                      {cards.length} {cards.length === 1 ? "programme" : "programmes"}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section
        id="courses"
        className="scroll-mt-24 bg-background px-4 py-14 sm:px-8 sm:py-20"
        aria-labelledby={`${area.slug}-courses-heading`}
      >
        <div className="mx-auto max-w-7xl">
          <h2
            id={`${area.slug}-courses-heading`}
            className="m-0 font-serif text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
          >
            {area.title} Programmes
          </h2>
          <div aria-hidden="true" className="mt-4 flex gap-1.5">
            <span className="h-1 w-12 rounded-full bg-primary" />
            <span className="h-1 w-5 rounded-full bg-success" />
          </div>
          <div className="mt-8">
            <CommonQualificationTabs
              areaTitle={area.title}
              cards={cards}
              tabs={tabs}
              className="mt-0"
              intro={
                area.coursesIntro ? (
                  <p className="m-0 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty">
                    {area.coursesIntro}
                  </p>
                ) : undefined
              }
            />
          </div>
        </div>
      </section>
    </main>
  );
}