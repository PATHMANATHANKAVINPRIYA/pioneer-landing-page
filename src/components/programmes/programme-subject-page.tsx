"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, GraduationCap, MapPin, Monitor } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { programmeAreas, qualificationSlug, type ProgrammeLevelDetail, type ProgrammeSubject } from "@/components/programmes/programmes-data";

const defaultLevelTabs = [
  {
    value: "certificate",
    label: "CERTIFICATE",
    duration: "3 - 6 Months",
    summary:
      "Gain practical foundational knowledge and essential skills for a quick start in this subject area.",
    outcomes: [
      "Core fundamentals",
      "Practical, job-ready skills",
      "Confidence to progress to further study",
    ],
  },
  {
    value: "diploma",
    label: "DIPLOMA",
    duration: "6 - 12 Months",
    summary:
      "Build a strong foundation with practical knowledge and essential skills in this subject area.",
    outcomes: [
      "Core subject fundamentals",
      "Practical skills for entry-level roles",
      "Confidence for further study",
    ],
  },
  {
    value: "hnd",
    label: "HND",
    duration: "18 - 24 Months",
    summary:
      "Develop deeper subject knowledge and applied skills for career progression and professional practice.",
    outcomes: [
      "Advanced practical knowledge",
      "Industry-relevant skills",
      "Pathway to degree-level study",
    ],
  },
  {
    value: "degree",
    label: "DEGREE",
    duration: "3 - 4 Years",
    summary:
      "Gain comprehensive academic and professional expertise to prepare for leadership and specialist roles.",
    outcomes: [
      "In-depth subject mastery",
      "Critical thinking and research skills",
      "Career and professional readiness",
    ],
  },
] as const;

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <Card className="mt-6 gap-0 border-pioneer-border py-0 shadow-sm">
      <CardContent className="p-6">
        <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-pioneer-brand">{title}</p>
        <ul className="m-0 mt-4 space-y-3 p-0 list-none">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-pioneer-text">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

type LevelTab = (typeof defaultLevelTabs)[number];

function LevelPanel({
  subject,
  level,
  detail,
}: {
  subject: ProgrammeSubject;
  level: LevelTab;
  detail?: ProgrammeLevelDetail;
}) {
  const title = detail?.title ?? `${subject.title} — ${level.label}`;
  const overview = detail?.overview ?? subject.overview;
  const duration = detail?.duration ?? level.duration;
  const summary = detail ? null : level.summary;
  const highlights = detail?.highlights ?? subject.highlights;
  const outcomes = detail ? [] : level.outcomes;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p className="home-kicker m-0 mb-3">Course Overview</p>
        <h3 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">
          {title}
        </h3>
        {detail && (
          <Link
            href={`/qualifications/${subject.areaSlug}/${qualificationSlug(detail.title)}`}
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline"
          >
            View Full Qualification Page
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        )}
        {detail?.intro && (
          <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
            {detail.intro}
          </p>
        )}
        <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
          {overview}
        </p>
        {summary && (
          <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
            {summary}
          </p>
        )}

        {detail?.qualificationStructure && (
          <div className="mt-6">
            <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-pioneer-brand">
              Qualification Structure
            </p>
            <p className="mb-0 mt-3 text-sm leading-relaxed text-pioneer-text text-pretty">
              {detail.qualificationStructure}
            </p>
          </div>
        )}

        <Card className="mt-8 gap-0 border-pioneer-border py-0 shadow-sm">
          <CardContent className="p-6">
            <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-pioneer-brand">
              Subject Details
            </p>
            <ul className="m-0 mt-4 grid gap-3 p-0 list-none sm:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-pioneer-text">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {detail?.semesters?.length
          ? detail.semesters.map((semester) => (
              <DetailList key={semester.label} title={semester.label} items={semester.units} />
            ))
          : null}

        {detail?.entryRequirements?.length ? (
          <DetailList title="Entry Requirements" items={detail.entryRequirements} />
        ) : null}

        {detail?.units?.length ? (
          <DetailList title="Mandatory Units" items={detail.units} />
        ) : null}

        {detail?.progression?.length ? (
          <DetailList title="Progression to Other Programmes" items={detail.progression} />
        ) : null}
      </div>

      <div className="space-y-5">
        <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
          <CardContent className="p-6">
            <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-pioneer-brand">
              Programme Details
            </p>
            <dl className="m-0 mt-4 space-y-4">
              {detail?.title && (
                <div className="flex items-start gap-3">
                  <GraduationCap aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
                  <div>
                    <dt className="text-sm font-medium text-pioneer-heading">Qualification Title</dt>
                    <dd className="m-0 text-sm text-pioneer-text">{detail.qualificationTitle ?? detail.title}</dd>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3">
                <Clock3 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
                <div>
                  <dt className="text-sm font-medium text-pioneer-heading">Duration</dt>
                  <dd className="m-0 text-sm text-pioneer-text">{duration}</dd>
                </div>
              </div>
              {detail?.totalCreditValue && (
                <div className="flex items-start gap-3">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
                  <div>
                    <dt className="text-sm font-medium text-pioneer-heading">Total Credit Value</dt>
                    <dd className="m-0 text-sm text-pioneer-text">{detail.totalCreditValue}</dd>
                  </div>
                </div>
              )}
              {detail?.guidedLearningHours && (
                <div className="flex items-start gap-3">
                  <Clock3 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
                  <div>
                    <dt className="text-sm font-medium text-pioneer-heading">Guided Learning Hours (GLH)</dt>
                    <dd className="m-0 text-sm text-pioneer-text">{detail.guidedLearningHours}</dd>
                  </div>
                </div>
              )}
              {detail?.gradingType && (
                <div className="flex items-start gap-3">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
                  <div>
                    <dt className="text-sm font-medium text-pioneer-heading">Overall Grading Type</dt>
                    <dd className="m-0 text-sm text-pioneer-text">{detail.gradingType}</dd>
                  </div>
                </div>
              )}
              {detail?.assessmentMethods && (
                <div className="flex items-start gap-3">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
                  <div>
                    <dt className="text-sm font-medium text-pioneer-heading">Assessment Methods</dt>
                    <dd className="m-0 text-sm text-pioneer-text">{detail.assessmentMethods}</dd>
                  </div>
                </div>
              )}
              {detail?.languageOfAssessment && (
                <div className="flex items-start gap-3">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
                  <div>
                    <dt className="text-sm font-medium text-pioneer-heading">Language of Assessment</dt>
                    <dd className="m-0 text-sm text-pioneer-text">{detail.languageOfAssessment}</dd>
                  </div>
                </div>
              )}
              {detail?.deliveryMode && (
                <div className="flex items-start gap-3">
                  <Monitor aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-pioneer-brand" />
                  <div>
                    <dt className="text-sm font-medium text-pioneer-heading">Delivery Mode</dt>
                    <dd className="m-0 text-sm text-pioneer-text">{detail.deliveryMode}</dd>
                  </div>
                </div>
              )}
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

        <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
          <CardContent className="p-6">
            <p className="m-0 text-sm font-semibold uppercase tracking-[0.14em] text-pioneer-brand">
              {outcomes.length ? "What this level offers" : "Next Step"}
            </p>
            {outcomes.length > 0 && (
              <ul className="m-0 mt-4 space-y-3 p-0 list-none">
                {outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-pioneer-text">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
            {!outcomes.length && (
              <p className="mb-0 mt-4 text-sm leading-relaxed text-pioneer-text">
                Apply now or contact our team for guidance on the {level.label} pathway for {subject.title}.
              </p>
            )}
            <Link
              href="/apply-now"
              className="mt-6 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/80"
            >
              Apply Now
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function inferDefaultLevel(subject: ProgrammeSubject) {
  const value = `${subject.level} ${subject.title}`.toLowerCase();
  if (value.includes("degree")) return "degree" as const;
  if (value.includes("hnd")) return "hnd" as const;
  if (value.includes("diploma")) return "diploma" as const;
  if (value.includes("certificate")) return "certificate" as const;
  return "diploma" as const;
}

export default function ProgrammeSubjectPage({ subject }: { subject: ProgrammeSubject }) {
  const area = programmeAreas.find((a) => a.slug === subject.areaSlug);
  const related = (area?.subjects ?? []).filter((s) => !s.hidden && s.slug !== subject.slug).slice(0, 4);
  const levelTabs = subject.levelDetails?.length
    ? defaultLevelTabs.filter((level) => subject.levelDetails?.some((detail) => detail.value === level.value))
    : defaultLevelTabs.filter((level) => level.value === inferDefaultLevel(subject));
  const showLevelTabs = !subject.degreeOnly && levelTabs.length > 1;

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
          <div className="mt-5 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="bg-success/15 text-success">
                  {subject.area}
                </Badge>
                <Badge variant="secondary" className="bg-primary/10 text-pioneer-brand">
                  {subject.degreeOnly
                    ? "DEGREE"
                    : subject.levelDetails?.length
                      ? levelTabs
                          .map((level) => subject.levelDetails?.find((d) => d.value === level.value)?.label ?? level.label)
                          .join(" / ")
                      : (levelTabs[0]?.label ?? subject.level.toUpperCase())}
                </Badge>
              </div>
              <h1 className="mt-5 mb-0 max-w-4xl text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl">
                {subject.title}
              </h1>
              <p className="mb-0 mt-5 max-w-3xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
                {subject.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/apply-now"
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/80"
                >
                  Apply Now
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-10 items-center justify-center rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium text-pioneer-heading no-underline transition-colors hover:bg-muted"
                >
                  Ask a Question
                </Link>
              </div>
            </div>

            {area?.image && (
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-pioneer-border shadow-sm">
                <Image
                  src={area.image}
                  alt={`${subject.title} at Pioneer International Campus`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          {showLevelTabs && (
            <>
              <p className="home-kicker m-0 mb-3">Qualification Levels</p>
              <h2 className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
                Choose your study level
              </h2>
              <p className="mb-0 mt-4 max-w-3xl text-base leading-relaxed text-pioneer-text text-pretty">
                Explore {subject.title} across different qualification levels. Select a level below to view the subject details.
              </p>
            </>
          )}

          {subject.degreeOnly ? (
            <div className="mt-8">
              <LevelPanel
                subject={subject}
                level={defaultLevelTabs.find((level) => level.value === "degree") ?? defaultLevelTabs[2]}
                detail={subject.levelDetails?.find((detail) => detail.value === "degree")}
              />
            </div>
          ) : showLevelTabs ? (
            <Tabs defaultValue={levelTabs[0]?.value ?? "diploma"} className="mt-8">
              <TabsList
                variant="line"
                className="h-auto w-full flex-wrap justify-start gap-1 rounded-none border-b border-pioneer-border bg-transparent p-0"
              >
                {levelTabs.map((level) => {
                  const levelDetail = subject.levelDetails?.find((d) => d.value === level.value);
                  return (
                    <TabsTrigger key={level.value} value={level.value} className="rounded-none px-4 py-3 text-sm font-semibold">
                      {levelDetail?.label ?? level.label}
                    </TabsTrigger>
                  );
                })}
              </TabsList>

              {levelTabs.map((level) => {
                const detail = subject.levelDetails?.find((d) => d.value === level.value);

                return (
                  <TabsContent key={level.value} value={level.value} className="pt-6">
                    <LevelPanel subject={subject} level={level} detail={detail} />
                  </TabsContent>
                );
              })}
            </Tabs>
          ) : (
            <div className="mt-8">
              <LevelPanel
                subject={subject}
                level={levelTabs[0] ?? defaultLevelTabs[0]}
                detail={subject.levelDetails?.find((detail) => detail.value === (levelTabs[0]?.value ?? "certificate"))}
              />
            </div>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-muted px-4 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-7xl">
            <p className="home-kicker m-0 mb-3">Related Subjects</p>
            <h2 className="m-0 text-2xl font-bold text-pioneer-heading sm:text-3xl">More in {subject.area}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/programmes/${item.areaSlug}/${item.slug}`}
                  className="rounded-2xl border border-pioneer-border bg-card p-5 no-underline shadow-sm transition-shadow hover:shadow-md"
                >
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
