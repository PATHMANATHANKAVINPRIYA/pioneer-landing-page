import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { QualificationDetail } from "@/lib/qualifications-data";

function ListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-10">
      <h2 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">{title}</h2>
      <ul className="m-0 mt-4 space-y-3 p-0 list-none">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-pioneer-text sm:text-base">
            <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-green-text" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * Body content for a qualification detail page: overview, structure,
 * modules, entry requirements, outcomes, and progression.
 *
 * The shared page shell around this content (breadcrumb hero, hero image,
 * qualification-details sidebar, apply actions) comes from the reusable
 * `QualificationDetailLayout`, applied by
 * `src/app/qualifications/[area]/[qualification]/layout.tsx` to every
 * "View Details" route. This component only renders the sections that
 * differ per qualification.
 */
export default function QualificationDetailPage({ qualification }: { qualification: QualificationDetail }) {
  const { detail } = qualification;

  return (
    <>
      <p className="home-kicker m-0 mb-3">Course Overview</p>
      <h2 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">Course Overview</h2>
      <div className="mt-4 space-y-4">
        {detail.overview.split("\n\n").map((paragraph) => (
          <p key={paragraph} className="m-0 text-base leading-relaxed text-pioneer-text text-pretty">
            {paragraph}
          </p>
        ))}
      </div>

      {detail.qualificationStructure && (
        <section className="mt-10">
          <h2 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">Qualification Structure</h2>
          <p className="mb-0 mt-4 text-base leading-relaxed text-pioneer-text text-pretty">
            {detail.qualificationStructure}
          </p>
        </section>
      )}

      {detail.semesters?.length ? (
        <section className="mt-10">
          <h2 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">Course Modules</h2>
          <div className="mt-4 space-y-4">
            {detail.semesters.map((semester) => (
              <Card key={semester.label} className="gap-0 border-pioneer-border py-0 shadow-sm">
                <CardContent className="p-5">
                  <h3 className="m-0 text-lg font-semibold text-pioneer-heading">{semester.label}</h3>
                  <ul className="m-0 mt-3 grid gap-2.5 p-0 list-none sm:grid-cols-2">
                    {semester.units.map((unit) => (
                      <li key={unit} className="flex items-start gap-2.5 text-sm leading-relaxed text-pioneer-text">
                        <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-green-text" />
                        <span>{unit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ) : null}

      {detail.entryRequirements?.length ? (
        <ListSection title="Entry Requirements" items={detail.entryRequirements} />
      ) : null}

      {detail.units?.length ? (
        <section className="mt-10">
          <h2 className="m-0 text-2xl font-bold leading-tight text-pioneer-heading sm:text-3xl">Mandatory Unit</h2>
          <ul className="m-0 mt-4 grid gap-3 p-0 list-none sm:grid-cols-2">
            {detail.units.map((unit) => (
              <li key={unit} className="flex items-start gap-3 rounded-xl border border-pioneer-border bg-card px-4 py-3 text-sm leading-relaxed text-pioneer-text shadow-sm">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-green-text" />
                <span>{unit}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {detail.learningOutcomes?.length ? (
        <ListSection title="Learning Outcomes" items={detail.learningOutcomes} />
      ) : null}

      {detail.progression?.length ? (
        <ListSection title="Progression to Other Qualifications" items={detail.progression} />
      ) : null}

      {/* No Apply Now here — the layout hero holds the page's single one.
          This stays a quiet text link so it never competes with it. */}
      <div className="mt-10">
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-pioneer-brand no-underline hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 rounded-sm"
        >
          Ask a question
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
          />
        </Link>
      </div>
    </>
  );
}
