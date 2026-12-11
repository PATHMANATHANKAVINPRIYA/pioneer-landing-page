import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { allQualifications, getQualificationHref, qualificationAreas } from "@/lib/qualifications-data";
import { cn } from "@/lib/utils";

const highlights = [
  "Internationally recognized UK pathways",
  "Practical, career-focused learning",
  "Flexible study options",
  "Supportive student guidance",
];

const PREVIEW_COUNT = 2;

export default function QualificationsPage() {
  return (
    <main>
      {/* Hero */}
      <section
        className="bg-gradient-to-br from-secondary via-muted to-background px-4 py-10 sm:px-8 sm:py-14"
        aria-labelledby="qualifications-heading"
      >
        <div className="mx-auto max-w-6xl">
          <p className="home-kicker m-0 mb-4 inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
            Qualifications · UK Qualifications
          </p>
          <h1
            id="qualifications-heading"
            className="m-0 max-w-3xl text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl"
          >
            Find the right qualification for your future
          </h1>
          <p className="mb-0 mt-5 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            We offer internationally recognized UK qualification pathways across key subject areas. Explore each area and discover subjects that match your goals.
          </p>
          <div className="mt-6 flex gap-1.5" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-primary" />
            <span className="h-1 w-10 rounded-full bg-success" />
          </div>

          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, i) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-xl border border-pioneer-border bg-card px-4 py-3 shadow-sm"
              >
                <BadgeCheck
                  aria-hidden="true"
                  className={cn("size-4 shrink-0", i % 2 === 0 ? "text-pioneer-brand" : "text-green-text")}
                />
                <span className="text-sm font-medium text-pioneer-heading">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Subject areas: 1 col → 2 (sm) → 3 (md) → 4 (lg) */}
      <section
        className="border-t border-pioneer-border bg-muted px-4 py-12 sm:px-8 sm:py-20"
        aria-labelledby="subject-areas-heading"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="bg-success/15 text-green-text">Subject Areas</Badge>
            <h2
              id="subject-areas-heading"
              className="mb-0 mt-4 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl"
            >
              Explore subjects by area
            </h2>
            <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
              Choose an area to see related subjects and pathways available at Pioneer International Campus.
            </p>
          </div>

          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {qualificationAreas.map((area, i) => {
              const Icon = area.Icon;
              const subjects = area.subjects.filter((s) => !s.hidden);
              const extra = subjects.length - PREVIEW_COUNT;
              const areaHref = area.href ?? `/qualifications/${area.slug}`;
              const blue = i % 2 === 0;

              return (
                <li key={area.slug} id={area.slug} className="scroll-mt-28">
                  <Card className="group relative h-full gap-0 overflow-hidden rounded-2xl border-pioneer-border py-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    {/* Image */}
                    <Link
                      href={areaHref}
                      className="relative block aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-secondary to-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      aria-label={`Explore ${area.title} qualifications`}
                    >
                      {area.image ? (
                        <Image
                          src={area.image}
                          alt={`${area.title} qualifications at Pioneer International Campus`}
                          fill
                          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                        />
                      ) : (
                        <Icon
                          aria-hidden="true"
                          className="absolute left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2 text-pioneer-brand/20"
                        />
                      )}
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/35 to-transparent" />

                      <span
                        className={cn(
                          "absolute bottom-3 left-3 inline-flex size-10 items-center justify-center rounded-xl bg-card shadow-md",
                          blue ? "text-pioneer-brand" : "text-green-text"
                        )}
                      >
                        <Icon aria-hidden="true" className="size-5" />
                      </span>

                    </Link>

                    <Badge
                      variant="secondary"
                      className="pointer-events-none absolute right-3 top-3 z-10 bg-card/95 text-pioneer-heading shadow-sm"
                    >
                      {subjects.length} {subjects.length === 1 ? "Subject" : "Subjects"}
                    </Badge>

                    {/* Content */}
                    <CardContent className="flex h-full flex-col gap-3 p-5">
                      <h3 className="m-0 text-xl font-bold leading-snug text-pioneer-heading">
                        {area.title}
                      </h3>
                      <p className="m-0 line-clamp-3 text-sm leading-relaxed text-pioneer-text text-pretty">
                        {area.description}
                      </p>

                      {/* Subject links */}
                      <ul className="m-0 mt-1 flex list-none flex-col gap-1.5 p-0">
                        {subjects.slice(0, PREVIEW_COUNT).map((subject) => {
                          const qualification = allQualifications.find(
                            (q) => q.subjectSlug === subject.slug && q.areaSlug === area.slug
                          );
                          return (
                            <li key={subject.slug} className="flex items-start gap-2 text-xs leading-snug">
                              <span
                                className={cn("mt-1 size-1.5 shrink-0 rounded-full", blue ? "bg-primary" : "bg-success")}
                                aria-hidden="true"
                              />
                              {qualification ? (
                                <Link
                                  href={getQualificationHref(qualification.areaSlug, qualification.slug)}
                                  className="line-clamp-2 min-h-6 py-1 text-pioneer-text no-underline hover:text-pioneer-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                                >
                                  {subject.title}
                                </Link>
                              ) : (
                                <span className="line-clamp-2 text-pioneer-text">{subject.title}</span>
                              )}
                            </li>
                          );
                        })}
                        {extra > 0 && (
                          <li className={cn("pl-3.5 text-xs font-medium", blue ? "text-pioneer-brand" : "text-green-text")}>
                            +{extra} more
                          </li>
                        )}
                      </ul>

                      <Link
                        href={areaHref}
                        className="mt-auto inline-flex items-center gap-2 border-t border-pioneer-border pt-4 text-sm font-semibold text-pioneer-heading no-underline transition-colors hover:text-pioneer-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        Explore {area.title}
                        <ArrowRight
                          aria-hidden="true"
                          className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                        />
                      </Link>
                    </CardContent>
                  </Card>
                </li>
              );
            })}

            {/* Guidance tile: fills the last slot in the grid */}
            <li className="md:col-span-2 lg:col-span-1">
              <Card className="h-full gap-0 overflow-hidden rounded-2xl border-0 bg-pioneer-to py-0 text-white shadow-md">
                <CardContent className="flex h-full flex-col gap-4 p-6">
                  <p className="m-0 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75">
                    Need Guidance?
                  </p>
                  <h3 className="m-0 text-2xl font-bold leading-snug text-white text-balance">
                    Not sure which qualification to choose?
                  </h3>
                  <p className="m-0 text-sm leading-relaxed text-white/85 text-pretty">
                    Our team can help you choose the right subject area and pathway based on your goals.
                  </p>
                  <div className="mt-auto flex flex-wrap gap-3 pt-2">
                    <Link
                      href="/apply-now"
                      className={cn(buttonVariants({ variant: "secondary" }), "no-underline")}
                    >
                      Apply Now
                      <ArrowRight aria-hidden="true" />
                    </Link>
                    <Link
                      href="/contact"
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "border-white/40 bg-transparent text-white no-underline hover:bg-white/10 hover:text-white"
                      )}
                    >
                      Contact Us
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
