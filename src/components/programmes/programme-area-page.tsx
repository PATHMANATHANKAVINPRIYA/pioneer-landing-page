"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  programmeAreaIcons,
  qualificationSlug,
  type ProgrammeArea,
  type ProgrammeSubject,
} from "@/components/programmes/programmes-data";

type SerializableArea = Omit<ProgrammeArea, "Icon">;

const levelTabs = [
  { value: "all", label: "ALL" },
  { value: "certificate", label: "CERTIFICATE" },
  { value: "diploma", label: "DIPLOMA" },
  { value: "hnd", label: "HND" },
  { value: "degree", label: "DEGREE" },
] as const;

function hasLevel(subject: ProgrammeSubject, level: (typeof levelTabs)[number]["value"]) {
  if (level === "all") return true;
  const haystack = [
    subject.level,
    ...(subject.levelDetails?.map((d) => d.label) ?? []),
    ...(subject.levelDetails?.map((d) => d.value) ?? []),
  ]
    .join(" ")
    .toLowerCase();

  if (level === "certificate") {
    return haystack.includes("certif");
  }

  return haystack.includes(level);
}

function subjectLevels(subject: ProgrammeSubject) {
  const labels = ["Certificate", "Diploma", "HND", "Degree"] as const;
  return labels
    .filter((label) => {
      const key = label.toLowerCase() as (typeof levelTabs)[number]["value"];
      return hasLevel(subject, key);
    })
    .map((label) => {
      const key = label.toLowerCase() as (typeof levelTabs)[number]["value"];
      const detail = subject.levelDetails?.find((d) => d.value === key);
      return detail?.displayLabel ?? detail?.label ?? label;
    });
}

type CourseCard = {
  key: string;
  title: string;
  description: string;
  badge: string;
  levels: string[];
  href: string;
  cta: string;
};

function courseCards(area: SerializableArea, level: (typeof levelTabs)[number]["value"]): CourseCard[] {
  const subjects = area.subjects.filter((s) => !s.hidden).filter((s) => hasLevel(s, level));

  return subjects.flatMap((subject) => {
    const details = subject.levelDetails;

    if (!details?.length) {
      const levels = subjectLevels(subject);
      return [
        {
          key: subject.slug,
          title: subject.title,
          description: subject.description,
          badge: `${levels.length} Levels`,
          levels,
          href: `/programmes/${area.slug}/${subject.slug}`,
          cta: "View Subject Details",
        },
      ];
    }

    const matchingDetails =
      level === "all"
        ? details
        : details.filter((detail) => detail.value === level);

    return matchingDetails.map((detail) => {
      const label = detail.displayLabel ?? detail.label;
      return {
        key: `${subject.slug}-${detail.value}`,
        title: detail.value === "degree" ? subject.title : (detail.cardTitle ?? detail.title),
        description: subject.description,
        badge: label,
        levels: [label],
        href: `/qualifications/${area.slug}/${qualificationSlug(detail.title)}`,
        cta: "View Qualification",
      };
    });
  });
}

function SubjectsGrid({ area, level }: { area: SerializableArea; level: (typeof levelTabs)[number]["value"] }) {
  const cards = courseCards(area, level);

  if (cards.length === 0) {
    return (
      <Card className="gap-0 border-pioneer-border py-0 shadow-sm">
        <CardContent className="p-6">
          <p className="m-0 text-sm text-pioneer-text">
            No subjects listed for this qualification level yet. Please contact us for available pathways.
          </p>
          <Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline">
            Contact Us <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((course) => (
        <Link key={course.key} href={course.href} className="group block h-full no-underline">
          <Card className="h-full gap-0 border-pioneer-border py-0 shadow-sm transition-shadow group-hover:shadow-md motion-reduce:transition-none">
            <CardContent className="flex h-full flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success">
                  <BookOpen aria-hidden="true" className="size-5" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-pioneer-brand">
                  <GraduationCap aria-hidden="true" className="size-3.5" />
                  {course.badge}
                </span>
              </div>

              <h3 className="mt-4 mb-0 text-lg font-semibold leading-snug text-pioneer-heading group-hover:text-pioneer-brand">
                {course.title}
              </h3>
              <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text text-pretty">{course.description}</p>

              <div className="mt-4">
                <p className="m-0 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Available Qualifications</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {course.levels.map((lvl) => (
                    <Badge key={lvl} variant="secondary" className="bg-muted text-pioneer-heading">
                      {lvl}
                    </Badge>
                  ))}
                </div>
              </div>

              <span className="mt-5 inline-flex items-center gap-2 border-t border-border pt-4 text-sm font-semibold text-pioneer-brand">
                {course.cta}
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
              </span>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}



export default function ProgrammeAreaPage({ area }: { area: SerializableArea }) {
  const Icon = programmeAreaIcons[area.iconName];

  return (
    <main>
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Link href="/programmes" className="inline-flex items-center gap-2 text-sm font-medium text-pioneer-brand no-underline">
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to Programmes
          </Link>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-pioneer-brand">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <Badge variant="secondary" className="bg-success/15 text-success">Qualification</Badge>
              </div>
              <h1 className="mt-5 mb-0 max-w-4xl text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl">
                {area.title}
              </h1>
              <p className="mb-0 mt-5 max-w-3xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
                {area.description}
              </p>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-pioneer-border shadow-sm">
              <Image
                src={area.image}
                alt={`${area.title} programmes at Pioneer International Campus`}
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
        <div className="mx-auto max-w-7xl">
          <p className="home-kicker m-0 mb-3">Subjects & Qualifications</p>
          <h2 className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            {area.title} subjects
          </h2>
          <p className="mb-0 mt-4 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty">
            Select a qualification level to filter subjects. Click a subject card to view full details.
          </p>

          <Tabs defaultValue="all" className="mt-8">
            <TabsList variant="line" className="h-auto w-full flex-wrap justify-start gap-1 rounded-none border-b border-pioneer-border bg-transparent p-0">
              {levelTabs.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value} className="rounded-none px-4 py-3 text-sm font-semibold">
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {levelTabs.map((tab) => (
              <TabsContent key={tab.value} value={tab.value} className="pt-6">
                <SubjectsGrid area={area} level={tab.value} />
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
    </main>
  );
}
