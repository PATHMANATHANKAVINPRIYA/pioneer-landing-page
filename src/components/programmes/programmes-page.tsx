import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { programmeAreas } from "@/components/programmes/programmes-data";

export default function ProgrammesPage() {
  return (
    <main>
      <section className="bg-muted px-4 py-10 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <Badge variant="secondary" className="bg-success/15 text-success">Programmes</Badge>
          <p className="home-kicker m-0 mb-3 mt-5">Explore Our Programmes</p>
          <h1 className="m-0 max-w-4xl text-4xl font-bold leading-[1.08] text-pioneer-heading text-balance sm:text-6xl">
            Programmes designed for your future
          </h1>
          <p className="mb-0 mt-5 max-w-3xl text-base leading-relaxed text-pioneer-text text-pretty sm:text-lg">
            Discover programmes across key subject areas. Select a subject to view details and take the next step.
          </p>
        </div>
      </section>

      <section className="bg-background px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-14">
          {programmeAreas.map((area) => {
            const Icon = area.Icon;
            const subjects = area.subjects.filter((subject) => !subject.hidden);
            return (
              <div key={area.slug} id={area.slug} className="scroll-mt-28">
                <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
                  <Link href={`/programmes/${area.slug}`} className="group relative block aspect-[16/10] overflow-hidden rounded-2xl border border-pioneer-border bg-muted shadow-sm">
                    <Image
                      src={area.image}
                      alt={`${area.title} programmes at Pioneer International Campus`}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </Link>

                  <div className="max-w-3xl">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-pioneer-brand">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <div>
                        <p className="home-kicker m-0">Subject Area</p>
                        <h2 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">{area.title}</h2>
                      </div>
                    </div>
                    <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">{area.description}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <Badge variant="secondary" className="w-fit bg-primary/10 text-pioneer-brand">
                        {subjects.length} Subjects
                      </Badge>
                      <Link href={`/programmes/${area.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline">
                        View {area.title} Qualification
                        <ArrowRight aria-hidden="true" className="size-4" />
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {subjects.map((subject) => (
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
            );
          })}
        </div>
      </section>
    </main>
  );
}
