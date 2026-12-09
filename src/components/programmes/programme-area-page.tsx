import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ProgrammeArea } from "@/components/programmes/programmes-data";

export default function ProgrammeAreaPage({ area }: { area: ProgrammeArea }) {
  const Icon = area.Icon;

  return (
    <main>
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Link href="/programmes" className="inline-flex items-center gap-2 text-sm font-medium text-pioneer-brand no-underline">
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to Programmes
          </Link>
          <div className="mt-5 flex items-center gap-3">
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
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="home-kicker m-0 mb-3">Subjects</p>
          <h2 className="m-0 text-3xl font-bold leading-tight text-pioneer-heading text-balance sm:text-4xl">
            {area.title} subjects
          </h2>
          <p className="mb-0 mt-4 max-w-2xl text-base leading-relaxed text-pioneer-text text-pretty">
            Choose a subject below to view the full programme details.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {area.subjects.map((subject) => (
              <Card key={subject.slug} className="h-full gap-0 border-pioneer-border py-0 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
                <CardContent className="flex h-full flex-col p-5">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-success/15 text-success">
                      <BookOpen aria-hidden="true" className="size-4" />
                    </span>
                    <div>
                      <h3 className="m-0 text-lg font-semibold leading-snug text-pioneer-heading">{subject.title}</h3>
                      <p className="mb-0 mt-2 text-sm leading-relaxed text-pioneer-text text-pretty">{subject.description}</p>
                    </div>
                  </div>
                  <Link
                    href={`/programmes/${area.slug}/${subject.slug}`}
                    className="mt-5 inline-flex items-center gap-2 border-t border-border pt-4 text-sm font-semibold text-pioneer-brand no-underline"
                  >
                    View Subject
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
